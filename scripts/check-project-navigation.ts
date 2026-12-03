import {strict as assert} from 'node:assert';
import {CASE_STUDIES,NICHE_TABS} from '../src/data/studioData';
import {projectNavigation} from '../src/lib/projectNavigation';
import {projectHref} from '../src/lib/studioRouter';
for(const tab of NICHE_TABS){
 const items=tab.id==='all'?CASE_STUDIES:CASE_STUDIES.filter(p=>p.niche===tab.id);
 for(const [i,current] of items.entries()){
  const result=projectNavigation(CASE_STUDIES,current,'?category='+tab.id);
  assert.equal(result.category,tab.id);assert.equal(result.index,i);assert.equal(result.items.length,items.length);
  if(items.length>1){assert.equal(result.next?.id,items[(i+1)%items.length].id);assert.equal(result.previous?.id,items[(i-1+items.length)%items.length].id);assert(new URL(projectHref(result.next!.id,tab.id),'http://localhost').searchParams.get('category')===tab.id);}
  else{assert.equal(result.next,null);assert.equal(result.previous,null);}
 }
}
assert.equal(projectNavigation(CASE_STUDIES,CASE_STUDIES[0],'?category=invalid').category,'all');
assert.equal(projectNavigation(CASE_STUDIES,CASE_STUDIES[0],'?category=ui-ux').category,'all');
assert.equal(projectNavigation(CASE_STUDIES,CASE_STUDIES[0],'').items.length,CASE_STUDIES.length);
console.log('Category isolation, all-work context, previous/next, wraparound, single-project and invalid-context checks passed.');
