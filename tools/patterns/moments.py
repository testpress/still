# Builds the Moments tiles (festivals and national days). Run: python3 moments.py → moments.json, then build_moments.py writes src/moments.jsx data.
import sys, os, json, importlib
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import scenes as S
S.FEST = True
from festivals import F, FILL
MOMENTS = {
 'newyear':     ['burst','rocket','popper','balloon','clock','jan1','streamer','star','sparkler'],
 'sankranti':   ['kite','sun','cane2','laddoo','kite','paddy','sun'],
 'pongal':      ['pot','cane2','kolam','paddy','sun','toran','pot'],
 'republic':    ['flag','chakra','bugle','star','flag','dove','marigold'],
 'holi':        ['splash','pichkari','gulal','drop','dhol','flower','splash','drop'],
 'eidfitr':     ['moon','fanoos','arch','rub','dome','star','moon'],
 'womensday':   ['venus','megaphone','heart','flower','star','rose','lily'],
 'tamilnewyear':['mango','neem','thali','kolam','vilakku','flower','toran'],
 'easter':      ['egg','lily','chick','basket','egg','flower','sun'],
 'eidadha':     ['moon','fanoos','dome','thali','rub','arch','star'],
 'independence':['flag','kite','chakra','dove','balloon','burst','flag'],
 'onam':        ['pookalam','boat','leaf','kuda','vilakku','palm','flower'],
 'ganesh':      ['modak','hibiscus','laddoo','dhol','toran','marigold','modak'],
 'teachers':    ['board','thanks','apple','book','pencil','bulb','globe','openbook'],
 'navratri':    ['dandiya','garbo','dhol','marigold','bow','toran','diya'],
 'ayudha':      ['veena','books','wrench','hammer','openbook','pencil','marigold'],
 'diwali':      ['diya','kandil','rangoli','burst','sparkler','marigold','toran','diya'],
 'gurunanak':   ['gurdwara','diya','thali','flower','toran','diya','star'],
 'childrens':   ['rose','boat2','spintop','crayon','ball','balloon','kite'],
 'christmas':   ['tree','bauble','snowflake','gift','cane','holly','bell','star'],
}
if __name__ == '__main__':
    res = {k: S.build(v, 31 + i*7, defs=True) for i, (k, v) in enumerate(MOMENTS.items())}
    json.dump(res, open(os.path.join(os.path.dirname(os.path.abspath(__file__)), 'moments.json'), 'w'))
    print({k: len(v) for k, v in res.items()})
