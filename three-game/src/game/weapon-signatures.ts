import type { WeaponDef } from './data';

export type SignatureTuneType =
  | 'sig_pistol' | 'sig_m1911' | 'sig_revolver' | 'sig_glock' | 'sig_magnum' | 'sig_blackstar'
  | 'sig_smg' | 'sig_mp9' | 'sig_frostmp9' | 'sig_teddy'
  | 'sig_shotgun' | 'sig_s12k' | 'sig_aa12' | 'sig_dusthowl'
  | 'sig_rifle' | 'sig_ak' | 'sig_aug' | 'sig_famas' | 'sig_qbz' | 'sig_hk416' | 'sig_m4legend'
  | 'sig_mini14' | 'sig_dmr' | 'sig_sr25' | 'sig_sniper' | 'sig_awmlegend' | 'sig_barrett' | 'sig_sphinxshot'
  | 'sig_lmg' | 'sig_minigun' | 'sig_ironbreaker'
  | 'sig_m79' | 'sig_m32' | 'sig_rpg' | 'sig_scraplauncher' | 'sig_carnage'
  | 'sig_bubbleWhale' | 'sig_mendBunny' | 'sig_starLoom';

export interface SignatureModSpec {
  id: SignatureTuneType;
  weaponId: string;
  label: string;
  desc: string;
  tag: string;
  pricePct: number;
  apply: (def: WeaponDef) => void;
}

export const WEAPON_SIGNATURES: Record<SignatureTuneType, SignatureModSpec> = {
  // --- 手枪 ---
  sig_pistol: {
    id: 'sig_pistol', weaponId: 'pistol', label: '三连发套筒', tag: '专属·三连发',
    desc: '【M9专属】每次射击打出 2 发连射快弹，射速 +25%，近战压制力大增', pricePct: 36,
    apply: (d) => { d.pellets += 1; d.rate *= 1.25; d.dmg *= 0.78; d.spread *= 1.15; d.signatureMod = 'sig_pistol'; },
  },
  sig_m1911: {
    id: 'sig_m1911', weaponId: 'm1911', label: '大口径制止弹', tag: '专属·重击定身',
    desc: '【M1911专属】单发伤害 +40% · 命中使普通敌人短暂停顿 0.35 秒', pricePct: 38,
    apply: (d) => { d.dmg *= 1.4; d.hitStun = Math.max(d.hitStun ?? 0, 0.35); d.signatureMod = 'sig_m1911'; },
  },
  sig_revolver: {
    id: 'sig_revolver', weaponId: 'revolver', label: '西部速射击锤', tag: '专属·速射暴击',
    desc: '【响尾蛇专属】射速 +65% · 弹匣前半段暴击率 +30%', pricePct: 40,
    apply: (d) => { d.rate *= 1.65; d.fullMagCrit = (d.fullMagCrit ?? 0) + 0.3; d.signatureMod = 'sig_revolver'; },
  },
  sig_glock: {
    id: 'sig_glock', weaponId: 'glock', label: '星火蔓延', tag: '专属·火焰爆溅',
    desc: '【Glock专属】灼烧持续 +2 秒 · 命中引发 90 半径星火溅射', pricePct: 40,
    apply: (d) => { d.statusDurationAdd = (d.statusDurationAdd ?? 0) + 2; d.impactBlast = { radius: 90, dmg: Math.round(d.dmg * 0.6) }; d.signatureMod = 'sig_glock'; },
  },
  sig_magnum: {
    id: 'sig_magnum', weaponId: 'magnum', label: '核芯裂变弹', tag: '专属·辐射增伤',
    desc: '【马格南专属】辐射伤害 +60% · 对辐射目标伤害 +35% · 穿透 +1', pricePct: 42,
    apply: (d) => { d.statusDpsMult = (d.statusDpsMult ?? 1) * 1.6; d.radDmgBonus = (d.radDmgBonus ?? 0) + 0.35; d.pierce += 1; d.signatureMod = 'sig_magnum'; },
  },
  sig_blackstar: {
    id: 'sig_blackstar', weaponId: 'blackstar', label: '赤焰双蚀', tag: '专属·双蚀爆发',
    desc: '【大黑星专属】同时触发灼烧与辐射时额外造成 30% 爆发伤害 · 暴击率 +14%', pricePct: 44,
    apply: (d) => { d.dualStatusDps = (d.dualStatusDps ?? 0) + 0.3; d.critRateBonus = (d.critRateBonus ?? 0) + 0.14; d.signatureMod = 'sig_blackstar'; },
  },

  // --- 冲锋枪 ---
  sig_smg: {
    id: 'sig_smg', weaponId: 'smg', label: '内置消音管', tag: '专属·消音精准',
    desc: '【MP5专属】枪声范围 −60% · 散布 −35% · 暴击率 +12%', pricePct: 36,
    apply: (d) => { d.noiseScale = (d.noiseScale ?? 1) * 0.4; d.spread *= 0.65; d.critRateBonus = (d.critRateBonus ?? 0) + 0.12; d.signatureMod = 'sig_smg'; },
  },
  sig_mp9: {
    id: 'sig_mp9', weaponId: 'mp9', label: '超高频闭锁', tag: '专属·极速跑打',
    desc: '【MP9专属】射速 +35% · 移动射击无散布惩罚 · 装填 −25%', pricePct: 38,
    apply: (d) => { d.rate *= 1.35; d.moveSpreadScale = 0; d.reload *= 0.75; d.signatureMod = 'sig_mp9'; },
  },
  sig_frostmp9: {
    id: 'sig_frostmp9', weaponId: 'frostmp9', label: '碎冰爆裂', tag: '专属·寒霜震爆',
    desc: '【冰风MP9专属】对冰缓目标伤害 +32% · 命中附带 85 半径寒霜爆裂', pricePct: 44,
    apply: (d) => { d.chilledDmgBonus = (d.chilledDmgBonus ?? 0) + 0.32; d.chillBonus = (d.chillBonus ?? 0) + 1.2; d.impactBlast = { radius: 85, dmg: Math.round(d.dmg * 0.65) }; d.signatureMod = 'sig_frostmp9'; },
  },
  sig_teddy: {
    id: 'sig_teddy', weaponId: 'teddy', label: '棉花糖弹雨', tag: '专属·双发减速',
    desc: '【泰迪专属】每次发射双发棉花弹（弹丸 +1）· 对减速目标伤害 +28%', pricePct: 42,
    apply: (d) => { d.pellets += 1; d.dmg *= 0.72; d.chilledDmgBonus = (d.chilledDmgBonus ?? 0) + 0.28; d.signatureMod = 'sig_teddy'; },
  },

  // --- 霰弹枪 ---
  sig_shotgun: {
    id: 'sig_shotgun', weaponId: 'shotgun', label: '独头穿甲弹', tag: '专属·独头重狙',
    desc: '【M870专属】改为单发高伤重弹（单发 ×5.2、射程 +65%、散布 −80%、穿透 +2）', pricePct: 40,
    apply: (d) => { d.pellets = 1; d.dmg *= 5.2; d.range *= 1.65; d.spread *= 0.2; d.pierce += 2; d.speed *= 1.35; d.signatureMod = 'sig_shotgun'; },
  },
  sig_s12k: {
    id: 'sig_s12k', weaponId: 's12k', label: '破门弹匣井', tag: '专属·快装连喷',
    desc: '【S12K专属】装填 −45% · 换弹后前 3 发射速 +45% 且额外 +2 弹丸', pricePct: 40,
    apply: (d) => { d.reload *= 0.55; d.reloadBurstShots = 3; d.signatureMod = 'sig_s12k'; },
  },
  sig_aa12: {
    id: 'sig_aa12', weaponId: 'aa12', label: '雷霆高爆弹', tag: '专属·溅射破阵',
    desc: '【AA12专属】每发附带 75 半径小型高爆震荡 · 弹匣 +35%', pricePct: 44,
    apply: (d) => { d.mag = Math.round(d.mag * 1.35); d.impactBlast = { radius: 75, dmg: 26, stun: 0.25 }; d.signatureMod = 'sig_aa12'; },
  },
  sig_dusthowl: {
    id: 'sig_dusthowl', weaponId: 'dusthowl', label: '炽沙风暴', tag: '专属·预热满溢',
    desc: '【沙嚎专属】弹丸 +2 · 预热上限 +12 · 预热叠加翻倍', pricePct: 42,
    apply: (d) => { d.pellets += 2; if (d.warmup) d.warmup = { gain: d.warmup.gain * 2, max: d.warmup.max + 12 }; d.signatureMod = 'sig_dusthowl'; },
  },

  // --- 突击步枪 ---
  sig_rifle: {
    id: 'sig_rifle', weaponId: 'rifle', label: '全能战术导轨', tag: '专属·全能强化',
    desc: '【M4A1专属】伤害 +16% · 射速 +16% · 散布 −25% · 装填 −20%', pricePct: 38,
    apply: (d) => { d.dmg *= 1.16; d.rate *= 1.16; d.spread *= 0.75; d.reload *= 0.8; d.signatureMod = 'sig_rifle'; },
  },
  sig_ak: {
    id: 'sig_ak', weaponId: 'ak', label: '重锤破甲枪机', tag: '专属·重弹穿甲',
    desc: '【AK47专属】伤害 +32% · 穿透 +2 · 无视 22% 护甲', pricePct: 40,
    apply: (d) => { d.dmg *= 1.32; d.pierce += 2; d.antiArmor = Math.min(0.9, (d.antiArmor ?? 0) + 0.22); d.signatureMod = 'sig_ak'; },
  },
  sig_aug: {
    id: 'sig_aug', weaponId: 'aug', label: '一体式高倍镜', tag: '专属·精准远射',
    desc: '【AUG专属】射程 +28% · 散布 −55% · 远距暴击率 +20%', pricePct: 40,
    apply: (d) => { d.range *= 1.28; d.spread *= 0.45; d.longRangeCrit = (d.longRangeCrit ?? 0) + 0.2; d.signatureMod = 'sig_aug'; },
  },
  sig_famas: {
    id: 'sig_famas', weaponId: 'famas', label: '疾风连射机匣', tag: '专属·极速无扩',
    desc: '【FAMAS专属】射速 +35% · 连射渐扩 −75% · 无视 15% 护甲', pricePct: 40,
    apply: (d) => { d.rate *= 1.35; d.bloomScale = (d.bloomScale ?? 1) * 0.25; d.antiArmor = Math.min(0.9, (d.antiArmor ?? 0) + 0.15); d.signatureMod = 'sig_famas'; },
  },
  sig_qbz: {
    id: 'sig_qbz', weaponId: 'qbz', label: '无托穿甲核心', tag: '专属·穿甲暴伤',
    desc: '【QBZ95专属】穿透 +2 · 暴击伤害 +45% · 移动散布 −45%', pricePct: 40,
    apply: (d) => { d.pierce += 2; d.critMultBonus = (d.critMultBonus ?? 0) + 0.45; d.moveSpreadScale = (d.moveSpreadScale ?? 1) * 0.55; d.signatureMod = 'sig_qbz'; },
  },
  sig_hk416: {
    id: 'sig_hk416', weaponId: 'hk416', label: '疾风导气活塞', tag: '专属·击杀回弹',
    desc: '【HK416专属】射速 +25% · 击倒敌人立即回复 20% 弹匣 · 装填 −20%', pricePct: 44,
    apply: (d) => { d.rate *= 1.25; d.reload *= 0.8; d.killAmmoRefill = (d.killAmmoRefill ?? 0) + 0.2; d.signatureMod = 'sig_hk416'; },
  },
  sig_m4legend: {
    id: 'sig_m4legend', weaponId: 'm4legend', label: '幻影棱镜弹', tag: '专属·暴击震波',
    desc: '【渐变之影专属】暴击率 +18% · 穿透 +2 · 暴击命中减速目标并引爆 95 半径棱镜余波', pricePct: 46,
    apply: (d) => { d.critRateBonus = (d.critRateBonus ?? 0) + 0.18; d.pierce += 2; d.critSlowAndSplash = true; d.signatureMod = 'sig_m4legend'; },
  },

  // --- 精确射手 & 狙击枪 ---
  sig_mini14: {
    id: 'sig_mini14', weaponId: 'mini14', label: '游击轻型木托', tag: '专属·高速游击',
    desc: '【Mini14专属】射速 +35% · 移动射击无散布惩罚 · 弹匣 +40%', pricePct: 38,
    apply: (d) => { d.rate *= 1.35; d.moveSpreadScale = 0; d.mag = Math.round(d.mag * 1.4); d.signatureMod = 'sig_mini14'; },
  },
  sig_dmr: {
    id: 'sig_dmr', weaponId: 'dmr', label: '狙击手弹道管', tag: '专属·高爆穿刺',
    desc: '【SVD专属】暴击率 +18% · 穿透 +2 · 射程 +22%', pricePct: 40,
    apply: (d) => { d.critRateBonus = (d.critRateBonus ?? 0) + 0.18; d.pierce += 2; d.range *= 1.22; d.signatureMod = 'sig_dmr'; },
  },
  sig_sr25: {
    id: 'sig_sr25', weaponId: 'sr25', label: '灰隼钨芯弹', tag: '专属·破甲暴伤',
    desc: '【SR25专属】无视 35% 护甲 · 暴击伤害 +55% · 装填 −20%', pricePct: 42,
    apply: (d) => { d.antiArmor = Math.min(0.9, (d.antiArmor ?? 0) + 0.35); d.critMultBonus = (d.critMultBonus ?? 0) + 0.55; d.reload *= 0.8; d.signatureMod = 'sig_sr25'; },
  },
  sig_sniper: {
    id: 'sig_sniper', weaponId: 'sniper', label: '马格南重狙弹', tag: '专属·重伤贯通',
    desc: '【AWM专属】伤害 +32% · 暴击率 +15% · 穿透 +2', pricePct: 42,
    apply: (d) => { d.dmg *= 1.32; d.critRateBonus = (d.critRateBonus ?? 0) + 0.15; d.pierce += 2; d.signatureMod = 'sig_sniper'; },
  },
  sig_awmlegend: {
    id: 'sig_awmlegend', weaponId: 'awmlegend', label: '龙息贯通弹', tag: '专属·龙炎爆裂',
    desc: '【龙纹AWM专属】穿透 +3 · 命中在目标处引爆 115 半径龙炎爆裂并留火', pricePct: 46,
    apply: (d) => { d.pierce += 3; d.impactBlast = { radius: 115, dmg: Math.round(d.dmg * 0.55), fireZone: true }; d.signatureMod = 'sig_awmlegend'; },
  },
  sig_barrett: {
    id: 'sig_barrett', weaponId: 'barrett', label: '反器材穿甲爆弹', tag: '专属·反装甲爆破',
    desc: '【巴雷特专属】无视 50% 护甲 · 对载具伤害 +60% · 命中引发 130 半径破片爆破', pricePct: 48,
    apply: (d) => { d.antiArmor = Math.min(0.9, (d.antiArmor ?? 0) + 0.5); d.vehicleDmgMult = (d.vehicleDmgMult ?? 1) * 1.6; d.impactBlast = { radius: 130, dmg: Math.round(d.dmg * 0.45), stun: 0.5 }; d.signatureMod = 'sig_barrett'; },
  },
  sig_sphinxshot: {
    id: 'sig_sphinxshot', weaponId: 'sphinxshot', label: '狮王双弦连弩', tag: '专属·双箭齐发',
    desc: '【狮吼弩专属】每次射击齐发 2 支弩箭 · 预热叠加翻倍', pricePct: 42,
    apply: (d) => { d.pellets += 1; d.dmg *= 0.72; d.spread = Math.max(d.spread, 0.025); if (d.warmup) d.warmup = { gain: d.warmup.gain * 2, max: d.warmup.max + 10 }; d.signatureMod = 'sig_sphinxshot'; },
  },

  // --- 机枪 ---
  sig_lmg: {
    id: 'sig_lmg', weaponId: 'lmg', label: '重型脚架压制', tag: '专属·精准压制',
    desc: '【M249专属】散布 −45% · 压制时长 +1.0 秒 · 弹匣 +50%', pricePct: 40,
    apply: (d) => { d.spread *= 0.55; d.suppressBonus = (d.suppressBonus ?? 0) + 1; d.mag = Math.round(d.mag * 1.5); d.signatureMod = 'sig_lmg'; },
  },
  sig_minigun: {
    id: 'sig_minigun', weaponId: 'minigun', label: '六管超频电机', tag: '专属·曳光爆弹',
    desc: '【M134专属】射速 +30% · 弹匣 +60% · 每第 5 发自动转为高爆曳光弹', pricePct: 46,
    apply: (d) => { d.rate *= 1.3; d.mag = Math.round(d.mag * 1.6); d.nthExplosive = 5; d.signatureMod = 'sig_minigun'; },
  },
  sig_ironbreaker: {
    id: 'sig_ironbreaker', weaponId: 'ironbreaker', label: '碎甲震荡芯', tag: '专属·破甲震波',
    desc: '【破壁者专属】无视护甲提升至 80% · 击破敌甲时引发 120 半径震荡波并眩晕敌人', pricePct: 46,
    apply: (d) => { d.antiArmor = 0.8; d.armorBreakBlast = 120; d.signatureMod = 'sig_ironbreaker'; },
  },

  // --- 发射器 ---
  sig_m79: {
    id: 'sig_m79', weaponId: 'm79', label: '双管快装膛', tag: '专属·双发快装',
    desc: '【M79专属】弹匣 +1（变为 2 发）· 装填 −45% · 爆炸范围 +25%', pricePct: 42,
    apply: (d) => { d.mag += 1; d.reload *= 0.55; if (d.blast) d.blast.radius *= 1.25; d.signatureMod = 'sig_m79'; },
  },
  sig_m32: {
    id: 'sig_m32', weaponId: 'm32', label: '连发转轮加速', tag: '专属·极速齐射',
    desc: '【M32专属】射速 +55% · 爆炸附带 0.8 秒眩晕 · 装填 −25%', pricePct: 44,
    apply: (d) => { d.rate *= 1.55; d.reload *= 0.75; d.blastStun = Math.max(d.blastStun ?? 0, 0.8); d.signatureMod = 'sig_m32'; },
  },
  sig_rpg: {
    id: 'sig_rpg', weaponId: 'rpg', label: '温压燃烧弹头', tag: '专属·温压焚烧',
    desc: '【RPG专属】爆炸半径 +38% · 爆炸伤害 +35% · 命中留下一片 4 秒燃烧区', pricePct: 48,
    apply: (d) => { if (d.blast) { d.blast.radius *= 1.38; d.blast.dmg *= 1.35; } d.impactBlast = { radius: d.blast?.radius ?? 260, dmg: 0, fireZone: true }; d.signatureMod = 'sig_rpg'; },
  },
  sig_scraplauncher: {
    id: 'sig_scraplauncher', weaponId: 'scraplauncher', label: '废物回收舱', tag: '专属·省弹增伤',
    desc: '【垃圾炮专属】45% 概率不消耗背包垃圾 · 垃圾弹伤害再 +25%', pricePct: 40,
    apply: (d) => { d.scrapRecycleChance = 0.45; d.dmg *= 1.25; d.signatureMod = 'sig_scraplauncher'; },
  },
  sig_carnage: {
    id: 'sig_carnage', weaponId: 'carnage', label: '狂欢彩带炮', tag: '专属·广域冰晕',
    desc: '【游乐炮专属】爆炸范围 +35% · 减速延长 1.5 秒并眩晕普通敌人 0.7 秒', pricePct: 44,
    apply: (d) => { if (d.blast) d.blast.radius *= 1.35; d.chillBonus = (d.chillBonus ?? 0) + 1.5; d.blastStun = Math.max(d.blastStun ?? 0, 0.7); d.signatureMod = 'sig_carnage'; },
  },

  // --- 毛绒玩具 ---
  sig_bubbleWhale: {
    id: 'sig_bubbleWhale', weaponId: 'bubbleWhale', label: '巨浪泡泡环', tag: '专属·水花爆裂',
    desc: '【泡泡鲸专属】泡泡范围 +55% · 冷却 −0.7 秒 · 泡泡环造成 35 点水花伤害', pricePct: 40,
    apply: (d) => { d.plushBoost = true; d.signatureMod = 'sig_bubbleWhale'; },
  },
  sig_mendBunny: {
    id: 'sig_mendBunny', weaponId: 'mendBunny', label: '超级缝合线', tag: '专属·溢疗转甲',
    desc: '【缝补兔专属】每 3 发触发 · 回复 9 点生命 · 满血时转为 +8 点护甲', pricePct: 40,
    apply: (d) => { d.plushBoost = true; d.signatureMod = 'sig_mendBunny'; },
  },
  sig_starLoom: {
    id: 'sig_starLoom', weaponId: 'starLoom', label: '星辰超新星', tag: '专属·星光爆裂',
    desc: '【星线梭专属】第 3 下连击伤害 +110% 并引爆 110 半径星光溅射，连击间隔放宽至 2.4 秒', pricePct: 42,
    apply: (d) => { d.plushBoost = true; d.signatureMod = 'sig_starLoom'; },
  },
};

export const SIGNATURE_TUNE_IDS = Object.keys(WEAPON_SIGNATURES) as SignatureTuneType[];

export function signatureModForWeapon(weaponId: string): SignatureTuneType | undefined {
  const id = (`sig_${weaponId}`) as SignatureTuneType;
  return Object.prototype.hasOwnProperty.call(WEAPON_SIGNATURES, id) ? id : undefined;
}

export function isSignatureTune(mod: string): mod is SignatureTuneType {
  return Object.prototype.hasOwnProperty.call(WEAPON_SIGNATURES, mod);
}
