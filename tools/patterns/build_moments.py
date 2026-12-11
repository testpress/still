# Writes the tiles and calendar at the top of src/moments.jsx (the logic below them is kept). Dates live here — update yearly.
import json, os
T=json.load(open(os.path.join(os.path.dirname(os.path.abspath(__file__)),'moments.json')))
# id: (name, greeting, regions, dates, verify)
# dates: 'MM-DD' fixed, or {year: [start, end]} ; the window shown = start - lead .. end
M = [
 ('newyear','New Year',"Happy New Year",None,'01-01',None,1),
 ('sankranti','Makar Sankranti',"Happy Makar Sankranti",None,{2027:['2027-01-14','2027-01-15'],2028:['2028-01-14','2028-01-15']},None,2),
 ('pongal','Pongal',"Happy Pongal",['TN','PY'],{2027:['2027-01-14','2027-01-16'],2028:['2028-01-14','2028-01-16']},None,2),
 ('republic','Republic Day',"Happy Republic Day",None,'01-26',None,1),
 ('holi','Holi',"Happy Holi",None,{2027:['2027-03-21','2027-03-22'],2028:['2028-03-10','2028-03-11']},[2027],2),
 ('eidfitr','Eid al-Fitr',"Eid Mubarak",None,{2027:['2027-03-10','2027-03-11'],2028:['2028-02-27','2028-02-28']},[2027,2028],1),
 ('womensday',"International Women's Day","Happy Women's Day",None,'03-08',None,1),
 ('tamilnewyear','Tamil New Year',"Happy Tamil New Year",['TN','PY'],'04-14',None,1),
 ('easter','Easter',"Happy Easter",None,{2027:['2027-03-28','2027-03-28'],2028:['2028-04-16','2028-04-16']},None,2),
 ('eidadha','Eid al-Adha',"Eid Mubarak",None,{2027:['2027-05-17','2027-05-17'],2028:['2028-05-05','2028-05-06']},[2027,2028],1),
 ('independence','Independence Day',"Happy Independence Day",None,'08-15',None,1),
 ('onam','Onam',"Happy Onam",['KL'],{2027:['2027-09-11','2027-09-12'],2028:['2028-08-31','2028-09-01']},None,3),
 ('ganesh','Ganesh Chaturthi',"Happy Ganesh Chaturthi",None,{2027:['2027-09-04','2027-09-04'],2028:['2028-08-23','2028-08-23']},[2028],2),
 ('teachers',"Teachers' Day","Happy Teachers' Day",None,'09-05',None,1),
 ('navratri','Navratri · Dussehra',"Happy Navratri",None,{2027:['2027-09-30','2027-10-09'],2028:['2028-09-19','2028-09-27']},[2028],1),
 ('ayudha','Ayudha Puja · Saraswati Puja',"Happy Ayudha Puja",['TN','KL','KA','AP','TS','PY'],{2027:['2027-10-08','2027-10-08'],2028:['2028-09-26','2028-09-26']},[2028],1),
 ('diwali','Diwali',"Happy Diwali",None,{2027:['2027-10-28','2027-10-29'],2028:['2028-10-16','2028-10-17']},None,3),
 ('gurunanak','Guru Nanak Jayanti',"Happy Gurpurab",None,{2027:['2027-11-14','2027-11-14'],2028:['2028-11-02','2028-11-02']},None,1),
 ('childrens',"Children's Day","Happy Children's Day",None,'11-14',None,1),
 ('christmas','Christmas',"Merry Christmas",None,'12-25',None,2),
]
CIVIC={'newyear','republic','independence','teachers','childrens','womensday'}
out = ["import { cx } from './util.js';", "import { PATTERNS, PatternSurface } from './patterns.jsx';", "",
"/**",
" * still. Moments — festival and national-day backgrounds that switch on by themselves for a few days around the day.",
" * Same rules as patterns: one colour (the accent), a CSS mask, light and dark. No deities, no people.",
" * Lunar dates (marked `verify`) move every year and some depend on the moon being sighted: ship the calendar",
" * as data your backend can update (`Moments.setCalendar`) rather than trusting this file.",
" */",
"const TILES = {"]
for m in M: out.append(f"  {m[0]}: {json.dumps(T[m[0]])},")
out.append("};")
out.append("export const MOMENTS = [")
for (i,n,g,reg,d,ver,lead) in M:
    out.append("  { id: %s, name: %s, greeting: %s, type: %s, regions: %s, %s, lead: %d%s }," % (
        json.dumps(i), json.dumps(n), json.dumps(g), json.dumps('civic' if i in CIVIC else 'festival'), json.dumps(reg),
        ("fixed: %s" % json.dumps(d)) if isinstance(d,str) else ("dates: %s" % json.dumps({str(k):v for k,v in d.items()})),
        lead, (", verify: %s" % json.dumps(ver)) if ver else ""))
out.append("];")
src=os.path.join(os.path.dirname(os.path.abspath(__file__)),'../../design-system/components/src/moments.jsx')
cur=open(src).read(); logic=cur[cur.index('\nfor (const m of MOMENTS)'):]
open(src,'w').write('\n'.join(out)+'\n'+logic)
print('wrote',src)
