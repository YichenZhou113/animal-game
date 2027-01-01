/* id|名字|外号|拉丁名|类(P群 S独行 G巨兽)|几只|每只公斤|攻|防|敏|凶|绝技|主场|不适应|量词|一句话
   攻防敏凶 0-100，按同体型比较。体重、数量单独算。 */
const RAW=`
pride|母狮狩猎队|真正动手的是她们|Panthera leo|P|6|130|82|46|74|76|pounce|sav|snow|头|一个狮群的大部分猎物都是她们围下来的
coalition|雄狮联盟|草原黑帮|Panthera leo|P|4|195|88|64|62|92|roar|sav|snow jun|头|几兄弟结伙抢地盘，南非有过一伙横扫了好几个狮群
hyenas|斑鬣狗帮|碎骨机|Crocuta crocuta|P|12|62|72|52|60|78|crush|sav|snow|只|母的当家，能把长颈鹿的腿骨咬碎
wolves|灰狼群|雪原长跑队|Canis lupus|P|15|46|66|40|76|74|swarm|snow mtn|des jun|头|追上几十公里也不散队
arcticwolves|北极狼群|白色幽灵|Canis lupus arctos|P|13|50|67|44|74|78|relay|snow|des jun sav|头|零下五十度照样围猎麝牛
wilddogs|非洲野犬群|接力杀手|Lycaon pictus|P|24|26|64|34|86|76|relay|sav des|snow|只|狩猎成功率高得吓人，靠轮流领跑
dholes|豺群|口哨军团|Cuon alpinus|P|30|17|62|30|84|84|swarm|jun mtn|des|只|印度的老记录里，有它们围攻老虎的故事
dingos|澳洲野犬群|荒野流浪军|Canis lupus dingo|P|28|19|66|38|78|60|swarm|des|snow|只|澳大利亚最大的陆地捕食者
buffalo|非洲水牛群|黑色死神|Syncerus caffer|P|3|680|36|46|34|86|wall|sav|snow mtn|头|会掉头回来，把同伴从狮子嘴里抢回去
bison|美洲野牛群|会跑的城墙|Bison bison|P|3|720|33|52|36|70|charge|snow sav|jun|头|一吨的身子，跑起来比人快一倍
gaurs|印度野牛群|肌肉怪|Bos gaurus|P|3|850|34|50|36|74|charge|jun|snow des|头|现存最大的野牛，老虎多半只敢挑小的
wildebeest|角马大军|百万迁徙|Connochaetes taurinus|P|8|200|34|38|58|40|charge|sav|snow mtn|头|每年上百万头一起过河
muskox|麝牛阵|冰原铁桶|Ovibos moschatus|P|4|300|48|62|32|84|wall|snow|des jun|头|围成一圈角朝外，狼群就没办法
boars|野猪群|冲阵的|Sus scrofa|P|10|95|56|56|52|80|charge|jun mtn|des|头|肩膀上有一层天然护甲，獠牙像刀片
baboons|狒狒军团|獠牙党|Papio anubis|P|26|26|64|34|66|72|swarm|sav mtn|snow|只|犬齿比豹子的还长，会反过来围殴豹子
chimps|黑猩猩战团|会打仗的|Pan troglodytes|P|11|50|76|46|74|74|ambush|jun|snow des|只|乌干达和坦桑尼亚都记录过它们群体间的战争
gorillas|大猩猩家族|银背带队|Gorilla gorilla|P|5|140|66|54|52|66|roar|jun mtn|snow des|只|真有危险，银背会挡在全家前面
cheetahs|猎豹兄弟连|速度党|Acinonyx jubatus|P|7|52|72|38|98|40|pounce|sav des|snow jun|只|兄弟几个一辈子不分开
crocs|尼罗鳄伏击群|渡口收费站|Crocodylus niloticus|P|3|380|58|58|28|76|roll|jun sav|snow mtn|条|守在渡口，等角马自己送上门
zebras|斑马骑兵队|后腿别碰|Equus quagga|P|6|280|32|38|64|54|kick|sav|snow jun|匹|一脚能踢碎狮子的下巴
horses|普氏野马群|草原铁蹄|Equus ferus przewalskii|P|6|300|30|38|66|56|kick|snow des|jun|匹|世界上最后的真正野马
komodos|科莫多巨蜥群|慢性死亡|Varanus komodoensis|P|9|75|72|60|44|74|venom|jun des|snow|条|咬一口就松开，跟着你等你倒下
roos|红袋鼠拳击队|澳洲拳王|Osphranter rufus|P|9|85|48|40|74|52|kick|des sav|snow jun|只|用尾巴撑着身子，两条后腿一起踹
siberian|东北虎|雪林之王|Panthera tigris altaica|S|1|215|88|54|72|80|pounce|snow mtn|des jun|头|野外有它吃掉棕熊的记录
bengal|孟加拉虎|丛林独裁者|Panthera tigris tigris|S|1|220|88|52|72|80|ambush|jun|snow des|头|单独就能放倒几百公斤的大鹿和水牛
sumatran|苏门答腊虎|最小的虎，最凶的脸|Panthera tigris sumatrae|S|1|120|88|50|82|78|ambush|jun|snow des|头|野外只剩几百只
africanlion|非洲雄狮|草原之王|Panthera leo|S|1|200|88|66|66|92|mane|sav des|snow jun|头|鬃毛就是护颈，这辈子都在打架
leopard|非洲豹|树上的刺客|Panthera pardus|S|1|68|86|50|88|66|climb|sav jun|snow|只|能把比自己还重的猎物拖上树
snowleopard|雪豹|雪山幽灵|Panthera uncia|S|1|52|76|46|92|52|climb|mtn snow|jun des sav|只|一跃能跨过十几米的深沟
jaguar|美洲豹|碎颅者|Panthera onca|S|1|100|94|56|78|82|crush|jun|snow des|只|别的大猫咬喉咙，它直接咬穿头骨
blackpanther|黑豹|暗夜本体|Panthera pardus|S|1|82|90|54|88|80|climb|jun|sav des snow|只|不是单独的物种，是黑化的豹和美洲豹
cougar|美洲狮|百名猫王|Puma concolor|S|1|72|76|46|90|52|climb|mtn des|jun|只|从阿拉斯加一直住到南美最南端
polar|北极熊|白色巨兽|Ursus maritimus|S|1|450|77|63|52|86|swipe|snow|des jun sav|头|现存最大的陆地食肉动物
kodiak|科迪亚克棕熊|岛上巨人|Ursus arctos middendorffi|S|1|490|71|66|48|80|swipe|mtn snow|des jun|头|站起来三米高，能和北极熊争最大
grizzly|北美灰熊|落基山暴君|Ursus arctos horribilis|S|1|290|74|64|54|88|frenzy|mtn snow|des jun|头|一巴掌能拍断鹿的脊椎
blackbear|美洲黑熊|林区路霸|Ursus americanus|S|1|140|60|60|60|44|swipe|mtn jun|des|头|块头不小，多数时候选择离开
moonbear|亚洲黑熊|胸口有月牙|Ursus thibetanus|S|1|125|66|58|60|76|swipe|mtn jun|des|头|脾气出了名的坏，常常站起来打
slothbear|懒熊|一点都不懒|Melursus ursinus|S|1|115|68|58|58|92|frenzy|jun|snow|头|见了老虎也敢往上冲
panda|大熊猫|国宝，但是熊|Ailuropoda melanoleuca|S|1|115|66|60|44|46|crush|mtn jun|des sav|只|天天啃竹子练出来的咬合力
silverback|银背大猩猩|山地霸王|Gorilla beringei|S|1|185|70|56|56|70|roar|jun|snow des sav|只|捶胸的声音一公里外都能听见
orangutan|红毛猩猩|雨林老拳师|Pongo pygmaeus|S|1|85|72|56|52|50|learn|jun|snow des sav|只|双臂张开超过两米
saltie|湾鳄|活着的恐龙|Crocodylus porosus|S|1|420|74|60|34|84|roll|jun|snow mtn des|条|实测咬合力在现存动物里排第一
gator|美洲短吻鳄|沼泽地主|Alligator mississippiensis|S|1|230|72|68|34|66|roll|jun|snow des mtn|条|水面结冰了，露个鼻孔照样活
anaconda|绿森蚺|绞肉绳|Eunectes murinus|S|1|100|82|54|34|60|squeeze|jun|snow des mtn|条|世界上最重的蛇
python|网纹蟒|七米长|Malayopython reticulatus|S|1|90|82|52|38|60|squeeze|jun|snow des|条|世界上最长的蛇
moose|驼鹿|顶着两把铲子|Alces alces|S|1|520|38|46|52|60|kick|snow|des jun sav|头|北美被它撞伤的人比被熊伤的多
yak|牦牛|高原坦克|Bos grunniens|S|1|580|44|54|42|74|steady|mtn snow|jun des sav|头|海拔五千米照样翻山，惹急了连车都顶
cassowary|鹤鸵|脚上绑匕首|Casuarius casuarius|S|1|55|60|30|72|70|lame|jun|snow des|只|内侧脚趾是十二厘米长的刀
ostrich|鸵鸟|时速七十|Struthio camelus|S|1|115|46|28|84|40|run|sav des|snow jun|只|一脚能踢死狮子，前提是踢得中
elephant|非洲象|陆地第一|Loxodonta africana|G|1|5800|59|75|26|80|stomp|sav|snow|头|六吨。它走过来的时候，狮子会让路
asianelephant|亚洲象|古代坦克|Elephas maximus|G|1|4200|56|70|28|78|stomp|jun|snow des|头|上过两千多年的战场
forestelephant|森林象|密林巨影|Loxodonta cyclotis|G|1|2800|64|80|32|76|stomp|jun|snow des|头|象牙又直又硬，走过的地方就是路
whiterhino|白犀|草原推土机|Ceratotherium simum|G|1|2300|62|80|32|66|charge|sav|snow jun|头|第二重的陆地动物，角能长到一米多
blackrhino|黑犀|一点就炸|Diceros bicornis|G|1|1150|71|88|42|94|charge|sav des|snow|头|眼神差火气大，连树桩都撞
indianrhino|印度犀|身披铁甲|Rhinoceros unicornis|G|1|2100|62|82|32|76|crush|jun|snow des|头|打架不用角，用下面那对剃刀一样的门牙
bullhippo|河马|半米獠牙|Hippopotamus amphibius|G|1|2600|74|70|30|94|crush|sav jun|snow mtn|头|非洲最危险的大型动物之一
giraffe|长颈鹿|六米高的铁锤|Giraffa camelopardalis|G|1|1200|60|60|40|58|kick|sav|snow jun|头|前蹄一脚能踢碎狮子的头骨
`;
