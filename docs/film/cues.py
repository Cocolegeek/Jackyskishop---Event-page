# Cues audio synchronisés sur les mêmes instants que la vidéo
import json
J=json.load(open('music.json'))
hits=J['hits']
typing=[h[0] for h in hits if 23.4<=h[0]<28 and h[1]>=.38]
CUES={
 'open_hit':.69,'stabs':[1.631,2.032,2.432,2.833],'title_push':3.477,
 'nums':[4.6,6.3,7.5],'funnel_rings':[8.9,10.5,12.1],'burst':15.226,
 'stream_nodes':[15.23,17.04,17.64,18.07,19.44,20.48],'portal':21.5,
 'type':typing[:18],'tick':typing[18],'press':typing[20],'ok':28.032,
 'brevo_inc':[28.45,28.85,29.2,29.443,29.64,29.843,30.041,30.15],
 'timeline':[30.244,30.441,30.645,30.842,31.237],'mail':[30.441,30.842],
 'jourJ':31.237,'zones':[32.85,33.63,34.44,37.27,39.23,40.83,42.43,43.63],'scan':33.63,'sale':45.645,'pullup':45.64,
 'bon':47.55,'re':50.44,'towers':[50.44,52.05,53.67,55.234],'instr':[56.05,58.456,60.035,61.637],'limits':[62.444,63.4,64.88],
 'steps':[65.631,68.04,71.233],'final_burst':72.052,'tag':[74.432,75.244,75.436],'logo':76.07
}
json.dump(CUES,open('cues.json','w'))
print(len(typing),CUES['tick'],CUES['press'])
