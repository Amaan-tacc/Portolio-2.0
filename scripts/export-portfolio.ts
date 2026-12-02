import { CASE_STUDIES, REEL_GALLERY } from '../src/data/studioData';
import { writeFileSync } from 'node:fs';
writeFileSync('portfolio-publication.json',JSON.stringify({projects:CASE_STUDIES,reel:REEL_GALLERY},null,2));
