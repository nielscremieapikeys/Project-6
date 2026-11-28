import {diagonalPart,diagonalSurface,mesh} from './corner-revision.js';
export const part=diagonalPart,surface=diagonalSurface;
export const geometry=()=>mesh(surface,'diagonal');
