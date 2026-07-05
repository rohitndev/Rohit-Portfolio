import { g1 } from './star/g1';
import { g2 } from './star/g2';
import { g3 } from './star/g3';
import { g4 } from './star/g4';
import { g5 } from './star/g5';

/** STAR case-study breakdown for a project detail page. */
export interface ProjectStar {
  situation: string[];
  task: string[];
  action: string[];
  results: string[];
}

/** Per-slug STAR content shown on each project's detail page (Situation / Task /
 *  Action / Results), mirroring the flagship capstone case-study format. */
export const projectStar: Record<string, ProjectStar> = {
  ...g1,
  ...g2,
  ...g3,
  ...g4,
  ...g5,
};
