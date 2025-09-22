import { Injectable } from '@nestjs/common';
import { PackedBox, PackedOrder } from './dto/pack.dto';
import { OrderDto } from './dto/order.dto';

type Box = {
  name: string;
  h: number;
  w: number;
  l: number;
  volume: number;
};

const BOXES: Box[] = [
  { name: 'Caixa 1', h: 30, w: 40, l: 80, volume: 30 * 40 * 80 },
  { name: 'Caixa 2', h: 50, w: 50, l: 40, volume: 50 * 50 * 40 },
  { name: 'Caixa 3', h: 50, w: 80, l: 60, volume: 50 * 80 * 60 },
];

@Injectable()
export class PackingService {
  // Attempt to pack a single order
  packOrder(order: OrderDto): PackedOrder {
    // copy products and compute volumes
    const products = order.products.map((p) => ({
      id: p.id,
      h: p.height,
      w: p.width,
      l: p.length,
      volume: p.height * p.width * p.length,
    }));

    // sort descending by volume
    products.sort((a, b) => b.volume - a.volume);

    const boxes: PackedBox[] = [];

    // Greedy: try to place each product into an existing box (any orientation allowed by checking dims), else open smallest box that fits
    for (const prod of products) {
      let placed = false;

      for (const b of boxes) {
        // find box definition
        const def = BOXES.find((x) => x.name === b.size);
        if (!def) continue;

        // simple remaining-volume heuristic (we don't track layout)
        const usedVolume = b['__usedVolume'] ?? 0;
        if (usedVolume + prod.volume <= def.volume && this.fitsInBox(prod, def)) {
          b.products.push(prod.id);
          b['__usedVolume'] = usedVolume + prod.volume;
          placed = true;
          break;
        }
      }

      if (placed) continue;

      // open a new box: choose the smallest box that can fit the product by dimensions
      const candidate = BOXES
        .filter((bx) => this.fitsInBox(prod, bx))
        .sort((a, b) => a.volume - b.volume)[0];

      if (!candidate) {
        // product doesn't fit any box by dimensions -> place in its own 'Oversize' box (still report)
        boxes.push({ size: 'Oversize', products: [prod.id] });
      } else {
        const newBox: PackedBox & { __usedVolume?: number } = {
          size: candidate.name,
          products: [prod.id],
          __usedVolume: prod.volume,
        } as any;
        boxes.push(newBox as PackedBox);
      }
    }

    // cleanup temporary fields
    for (const b of boxes) {
      if ((b as any)['__usedVolume']) delete (b as any)['__usedVolume'];
    }

    return { orderId: order.id, boxes };
  }

  // Very simple check: product dimensions can be rotated; check if any permutation fits
  private fitsInBox(prod: { h: number; w: number; l: number }, box: Box) {
    const dims = [prod.h, prod.w, prod.l];
    const boxDims = [box.h, box.w, box.l];

    // check any permutation
    const permutations = this.permute(dims);
    return permutations.some((p) => p[0] <= boxDims[0] && p[1] <= boxDims[1] && p[2] <= boxDims[2]);
  }

  private permute(arr: number[]) {
    const results: number[][] = [];
    const used = Array(arr.length).fill(false);

    const backtrack = (path: number[]) => {
      if (path.length === arr.length) {
        results.push([...path]);
        return;
      }
      for (let i = 0; i < arr.length; i++) {
        if (used[i]) continue;
        used[i] = true;
        path.push(arr[i]);
        backtrack(path);
        path.pop();
        used[i] = false;
      }
    };

    backtrack([]);
    return results;
  }
}
