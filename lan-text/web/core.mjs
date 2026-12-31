function _M0TP215xzy65316_2dlgtm4duel7Catalog(param0, param1, param2) {
  this.next_id = param0;
  this.tracks = param1;
  this.categories = param2;
}
function _M0TPB5ArrayGRP215xzy65316_2dlgtm4duel5TrackE(param0, param1) {
  this.buf = param0;
  this.len = param1;
}
function _M0TPB5ArrayGsE(param0, param1) {
  this.buf = param0;
  this.len = param1;
}
function _M0TP215xzy65316_2dlgtm4duel10CustomGame(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9, param10, param11, param12, param13) {
  this.phase = param0;
  this.players = param1;
  this.starter = param2;
  this.turns = param3;
  this.cursor = param4;
  this.level = param5;
  this.clip_ms = param6;
  this.limit_ms = param7;
  this.order = param8;
  this.opts = param9;
  this.score = param10;
  this.hits = param11;
  this.done = param12;
  this.last = param13;
}
function _M0TPB5ArrayGiE(param0, param1) {
  this.buf = param0;
  this.len = param1;
}
function _M0TPB5ArrayGRPB5ArrayGiEE(param0, param1) {
  this.buf = param0;
  this.len = param1;
}
function _M0TP215xzy65316_2dlgtm4duel5Match(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9, param10) {
  this.phase = param0;
  this.players = param1;
  this.turns = param2;
  this.cursor = param3;
  this.ms = param4;
  this.order = param5;
  this.shifts = param6;
  this.scores = param7;
  this.corrects = param8;
  this.done = param9;
  this.last_points = param10;
}
function _M0TPB5ArrayGRP215xzy65316_2dlgtm4duel8QuestionE(param0, param1) {
  this.buf = param0;
  this.len = param1;
}
function _M0TP215xzy65316_2dlgtm4duel8Question(param0, param1, param2, param3, param4) {
  this.cat = param0;
  this.prompt = param1;
  this.choices = param2;
  this.correct = param3;
  this.explain = param4;
}
function _M0TPC16string10StringView(param0, param1, param2) {
  this.str = param0;
  this.start = param1;
  this.end = param2;
}
function $oob() {
  throw new Error("Index out of bounds");
}
class $PanicError extends Error {}
function $panic(message) {
  throw new $PanicError(message);
}
function _M0TPB13StringBuilder(param0) {
  this.val = param0;
}
var _M0FPB19int__to__string__js = (x, radix) => {
  return x.toString(radix);
};
function _M0TP215xzy65316_2dlgtm4duel5Track(param0, param1, param2, param3, param4) {
  this.id = param0;
  this.title = param1;
  this.artist = param2;
  this.genre = param3;
  this.category = param4;
}
function _M0TPB8MutLocalGiE(param0) {
  this.val = param0;
}
var _M0FP092moonbitlang_2fcore_2fbuiltin_2fStringBuilder_24as_24_40moonbitlang_2fcore_2fbuiltin_2eLogger = { method_0: _M0IPB13StringBuilderPB6Logger13write__string, method_1: _M0IP016_24default__implPB6Logger16write__substringGRPB13StringBuilderE, method_2: _M0IPB13StringBuilderPB6Logger11write__view, method_3: _M0IPB13StringBuilderPB6Logger11write__char, method_4: _M0IP016_24default__implPB6Logger28write__string__interpolationGRPB13StringBuilderE, method_5: _M0IP016_24default__implPB6Logger5writeGRPB13StringBuilderE };
var _M0FP215xzy65316_2dlgtm4duel7catalog = new _M0TP215xzy65316_2dlgtm4duel7Catalog(1, new _M0TPB5ArrayGRP215xzy65316_2dlgtm4duel5TrackE([], 0), new _M0TPB5ArrayGsE(["未分类"], 1));
var _M0FP215xzy65316_2dlgtm4duel2sg = new _M0TP215xzy65316_2dlgtm4duel10CustomGame(0, 2, 0, 0, 0, 0, 12000, 20000, new _M0TPB5ArrayGiE([], 0), new _M0TPB5ArrayGRPB5ArrayGiEE([], 0), new _M0TPB5ArrayGiE([0, 0], 2), new _M0TPB5ArrayGiE([0, 0], 2), new _M0TPB5ArrayGiE([0, 0], 2), 0);
var _M0FP215xzy65316_2dlgtm4duel4game = new _M0TP215xzy65316_2dlgtm4duel5Match(0, 2, 0, 0, 15000, new _M0TPB5ArrayGiE([], 0), new _M0TPB5ArrayGiE([], 0), new _M0TPB5ArrayGiE([0, 0], 2), new _M0TPB5ArrayGiE([0, 0], 2), new _M0TPB5ArrayGiE([0, 0], 2), 0);
var _M0FP215xzy65316_2dlgtm4duel4bank = new _M0TPB5ArrayGRP215xzy65316_2dlgtm4duel8QuestionE([new _M0TP215xzy65316_2dlgtm4duel8Question(0, "钢琴上相邻两个键（不跳过任何键）通常相差什么？", new _M0TPB5ArrayGsE(["半音", "全音", "三度", "八度"], 4), 0, "相邻键的音高距离是一个半音；两个连续半音构成一个全音。"), new _M0TP215xzy65316_2dlgtm4duel8Question(0, "在 4/4 拍的常见记法中，一个小节有几拍？", new _M0TPB5ArrayGsE(["两拍", "三拍", "四拍", "六拍"], 4), 2, "上方数字表示每小节的拍数，下方数字 4 表示四分音符为一拍。"), new _M0TP215xzy65316_2dlgtm4duel8Question(0, "若四分音符是一拍，通常二分音符占几拍？", new _M0TPB5ArrayGsE(["半拍", "一拍", "两拍", "四拍"], 4), 2, "二分音符的时值是四分音符的两倍。"), new _M0TP215xzy65316_2dlgtm4duel8Question(0, "下列哪个词最直接表示音乐的快慢？", new _M0TPB5ArrayGsE(["音色", "速度", "调号", "音域"], 4), 1, "速度决定拍子的快慢，通常可用 BPM 表示。"), new _M0TP215xzy65316_2dlgtm4duel8Question(0, "从一个 C 音到下一个更高的 C 音，是哪个音程？", new _M0TPB5ArrayGsE(["二度", "三度", "五度", "八度"], 4), 3, "相邻同名音之间的距离是八度。"), new _M0TP215xzy65316_2dlgtm4duel8Question(0, "乐谱上的 p 通常提示演奏者怎样演奏？", new _M0TPB5ArrayGsE(["较轻", "较响", "越来越快", "完全停下"], 4), 0, "p 是 piano 的缩写，通常表示较轻的力度。"), new _M0TP215xzy65316_2dlgtm4duel8Question(0, "乐谱上的 f 通常表示什么？", new _M0TPB5ArrayGsE(["渐慢", "较响", "休止", "反复一次"], 4), 1, "f 是 forte 的缩写，通常表示较响的力度。"), new _M0TP215xzy65316_2dlgtm4duel8Question(0, "用来记录音乐中静默时长的记号叫什么？", new _M0TPB5ArrayGsE(["调号", "休止符", "连音线", "拍号"], 4), 1, "休止符表示在规定时值内不发音。"), new _M0TP215xzy65316_2dlgtm4duel8Question(0, "常见五线谱由几条平行横线构成？", new _M0TPB5ArrayGsE(["四条", "五条", "六条", "七条"], 4), 1, "五线谱包括五条线和四个线间，用于定位音高。"), new _M0TP215xzy65316_2dlgtm4duel8Question(0, "渐强常用哪个音乐术语表示？", new _M0TPB5ArrayGsE(["Crescendo", "Adagio", "Staccato", "Da capo"], 4), 0, "Crescendo 意为逐渐增强力度。"), new _M0TP215xzy65316_2dlgtm4duel8Question(0, "下列哪一项是节拍器的主要用途？", new _M0TPB5ArrayGsE(["判断乐器材质", "提供稳定的拍点", "修改歌词", "自动选择调性"], 4), 1, "节拍器帮助演奏者建立和保持稳定节拍。"), new _M0TP215xzy65316_2dlgtm4duel8Question(0, "升号通常使一个音如何变化？", new _M0TPB5ArrayGsE(["降低半音", "升高全音", "升高半音", "保持音高不变"], 4), 2, "升号通常使其作用的音升高半音。"), new _M0TP215xzy65316_2dlgtm4duel8Question(0, "降号通常使一个音如何变化？", new _M0TPB5ArrayGsE(["升高半音", "降低半音", "降低一个八度", "保持音高不变"], 4), 1, "降号通常使其作用的音降低半音。"), new _M0TP215xzy65316_2dlgtm4duel8Question(0, "当音乐标记 legato 时，常见要求是什么？", new _M0TPB5ArrayGsE(["各音连贯", "各音断开", "极快速度", "完全无声"], 4), 0, "Legato 意为连奏，强调音与音之间的连贯。"), new _M0TP215xzy65316_2dlgtm4duel8Question(0, "常见的 A4 标准音高通常是多少赫兹？", new _M0TPB5ArrayGsE(["220", "330", "440", "880"], 4), 2, "现代常用标准音 A4 多取 440 Hz，具体演奏标准可能有所不同。"), new _M0TP215xzy65316_2dlgtm4duel8Question(0, "在相同条件下，音的频率越高，通常听感怎样？", new _M0TPB5ArrayGsE(["音高越低", "声音一定越响", "音高越高", "时值一定越长"], 4), 2, "频率与音高密切相关；响度与持续时间是不同属性。"), new _M0TP215xzy65316_2dlgtm4duel8Question(1, "哪件乐器通常通过弓摩擦琴弦发声？", new _M0TPB5ArrayGsE(["小提琴", "长笛", "小号", "木鱼"], 4), 0, "小提琴是常见弓弦乐器，也可以拨弦发音。"), new _M0TP215xzy65316_2dlgtm4duel8Question(1, "长笛在交响乐队中通常属于哪个乐器组？", new _M0TPB5ArrayGsE(["弦乐组", "铜管组", "木管组", "打击乐组"], 4), 2, "长笛虽然多用金属制作，但按发音结构与演奏方式归入木管。"), new _M0TP215xzy65316_2dlgtm4duel8Question(1, "小号主要通过什么方式激发振动？", new _M0TPB5ArrayGsE(["敲击琴键", "吹奏并振动双唇", "摩擦琴弦", "拉动手风箱"], 4), 1, "小号属于铜管乐器，演奏者通过双唇振动产生音，再由管体共鸣。"), new _M0TP215xzy65316_2dlgtm4duel8Question(1, "现代标准钢琴一般有多少个琴键？", new _M0TPB5ArrayGsE(["61", "76", "88", "96"], 4), 2, "现代标准钢琴通常有 88 键；其他键数的乐器也存在。"), new _M0TP215xzy65316_2dlgtm4duel8Question(1, "古筝属于哪一类中国传统乐器？", new _M0TPB5ArrayGsE(["拨弦乐器", "双簧管乐器", "膜鸣打击乐器", "铜管乐器"], 4), 0, "古筝以拨动琴弦发声，筝码可用于调节琴弦的有效长度和音高。"), new _M0TP215xzy65316_2dlgtm4duel8Question(1, "二胡通常有几根弦？", new _M0TPB5ArrayGsE(["一根", "两根", "四根", "六根"], 4), 1, "二胡的常规结构有两根弦，弓毛通常夹在两弦之间。"), new _M0TP215xzy65316_2dlgtm4duel8Question(1, "标准的常见六弦吉他有几根弦？", new _M0TPB5ArrayGsE(["四根", "五根", "六根", "八根"], 4), 2, "常见标准吉他有六根弦；也有其他弦数的变体。"), new _M0TP215xzy65316_2dlgtm4duel8Question(1, "木琴发声主要依靠什么？", new _M0TPB5ArrayGsE(["木质音板被敲击", "管内空气被吹动", "弓弦摩擦", "电子振荡器"], 4), 0, "木琴的主要发音部件是按不同音高排列的木质音板。"), new _M0TP215xzy65316_2dlgtm4duel8Question(1, "管风琴的典型传统发声机制是什么？", new _M0TPB5ArrayGsE(["琴槌击弦", "拨动金属片", "风通过不同音管", "两片铜碟碰撞"], 4), 2, "传统管风琴用送入音管的气流发声。"), new _M0TP215xzy65316_2dlgtm4duel8Question(1, "在常见的四件西洋弓弦乐器中，哪个音域最低？", new _M0TPB5ArrayGsE(["小提琴", "中提琴", "大提琴", "低音提琴"], 4), 3, "低音提琴一般承担更低的音域，是乐队的重要低音基础。"), new _M0TP215xzy65316_2dlgtm4duel8Question(1, "手风琴的风箱有什么关键作用？", new _M0TPB5ArrayGsE(["给簧片供给气流", "给琴弦增加张力", "直接敲击音板", "稳定电源电压"], 4), 0, "风箱使空气通过簧片，推动簧片振动发声。"), new _M0TP215xzy65316_2dlgtm4duel8Question(1, "双簧管的发声关键部件是什么？", new _M0TPB5ArrayGsE(["琴弓", "双簧片", "金属音板", "磁性拾音器"], 4), 1, "双簧管通过两片簧片相互振动来激发管内空气。"), new _M0TP215xzy65316_2dlgtm4duel8Question(1, "下列哪种乐器常用踏板调节鼓膜张力来改变音高？", new _M0TPB5ArrayGsE(["三角铁", "定音鼓", "响板", "铃鼓"], 4), 1, "现代定音鼓通常配有踏板调音机构，用于改变鼓膜张力。"), new _M0TP215xzy65316_2dlgtm4duel8Question(1, "唢呐在常见分类中属于什么乐器？", new _M0TPB5ArrayGsE(["吹奏乐器", "拨弦乐器", "键盘乐器", "拉弦乐器"], 4), 0, "唢呐是具有双簧发音结构的传统吹奏乐器。"), new _M0TP215xzy65316_2dlgtm4duel8Question(1, "下列哪种乐器以一系列长短不同的金属管，通过敲击发声？", new _M0TPB5ArrayGsE(["排钟", "竹笛", "扬琴", "竖琴"], 4), 0, "排钟（管钟）通过敲击长短不同的悬挂金属管发出不同音高。"), new _M0TP215xzy65316_2dlgtm4duel8Question(1, "扬琴常见的演奏方式是什么？", new _M0TPB5ArrayGsE(["用琴竹击弦", "用弓持续摩擦", "直接吹管", "拍击鼓膜"], 4), 0, "扬琴使用小槌（琴竹）击弦，属于击弦乐器。"), new _M0TP215xzy65316_2dlgtm4duel8Question(2, "交响乐团演出中，指挥最主要的工作是什么？", new _M0TPB5ArrayGsE(["售票", "协调演奏与音乐表达", "替每位成员演奏", "记录所有观众名字"], 4), 1, "指挥通过手势与排练协调节拍、力度、进入时机和整体音乐表达。"), new _M0TP215xzy65316_2dlgtm4duel8Question(2, "合唱中常见 SATB 的 B 代表哪个声部？", new _M0TPB5ArrayGsE(["Bass（低声部）", "Baroque（巴洛克）", "Beat（节拍）", "Bridge（桥段）"], 4), 0, "SATB 是常见混声合唱四声部：女高、女低、男高、男低。"), new _M0TP215xzy65316_2dlgtm4duel8Question(2, "在小型乐团中，重奏术语“二重奏”表示多少位演奏者？", new _M0TPB5ArrayGsE(["两位", "三位", "四位", "五位"], 4), 0, "二重奏通常指两位音乐表演者或两组独立声部合作。"), new _M0TP215xzy65316_2dlgtm4duel8Question(2, "将已经录下的声音进行声部平衡、空间和效果调整，通常称为什么？", new _M0TPB5ArrayGsE(["调音", "混音", "视唱", "配弓"], 4), 1, "混音将多条录音轨进行平衡和处理，形成整体声音。"), new _M0TP215xzy65316_2dlgtm4duel8Question(2, "音乐中反复出现、容易辨认的一小段材料常被称作什么？", new _M0TPB5ArrayGsE(["动机", "谱架", "混响器", "指挥棒"], 4), 0, "动机是可发展、重复或变化的短小音乐材料。"), new _M0TP215xzy65316_2dlgtm4duel8Question(2, "BPM 这一速度单位的含义是什么？", new _M0TPB5ArrayGsE(["每秒字数", "每分钟拍数", "每分钟演奏人数", "每拍音符种类"], 4), 1, "BPM 即 beats per minute，表示每分钟的拍点数量。"), new _M0TP215xzy65316_2dlgtm4duel8Question(2, "哪一项最能区分音高相同、响度相近的钢琴与小提琴？", new _M0TPB5ArrayGsE(["音色", "拍号", "休止符", "音名"], 4), 0, "不同振动结构和泛音等因素形成不同音色。"), new _M0TP215xzy65316_2dlgtm4duel8Question(2, "复调音乐的核心特征通常是什么？", new _M0TPB5ArrayGsE(["只能由独唱者完成", "有多个相对独立的旋律声部", "一定没有节奏", "只能用一件乐器"], 4), 1, "复调以多个相对独立且相互配合的旋律声部为特征。"), new _M0TP215xzy65316_2dlgtm4duel8Question(2, "对于常见的无伴奏合唱，a cappella 的含义是什么？", new _M0TPB5ArrayGsE(["必须使用钢琴", "主要由人声演唱而不依赖乐器伴奏", "必须演奏打击乐", "音乐速度很快"], 4), 1, "A cappella 常指无乐器伴奏的人声表演。"), new _M0TP215xzy65316_2dlgtm4duel8Question(2, "从听觉角度说，回声是由于什么现象形成？", new _M0TPB5ArrayGsE(["声波反射", "光线折射", "琴键自动升高", "磁场改变拍号"], 4), 0, "声波遇到表面反射，反射声足够延迟时可听到回声。"), new _M0TP215xzy65316_2dlgtm4duel8Question(2, "交响乐团中通常由谁负责首席小提琴的演奏与协作职责？", new _M0TPB5ArrayGsE(["首席小提琴手", "钢琴调律师", "售票员", "录音师"], 4), 0, "首席小提琴手在演奏、弓法等方面负责组织协作。"), new _M0TP215xzy65316_2dlgtm4duel8Question(2, "音乐术语“独奏”通常强调什么？", new _M0TPB5ArrayGsE(["一位演奏者承担主要表演", "演出没有观众", "速度必须极快", "曲目仅有一个音"], 4), 0, "独奏强调一位表演者的主要演奏角色，可以有伴奏。"), new _M0TP215xzy65316_2dlgtm4duel8Question(2, "即兴演奏与完全照谱演奏的重要差别在哪里？", new _M0TPB5ArrayGsE(["即兴可在演奏中创作或发展内容", "即兴必须使用电脑", "即兴一定没有节奏", "即兴只能使用铜管"], 4), 0, "即兴演奏在一定框架或自由条件下实时创作、变化音乐内容。"), new _M0TP215xzy65316_2dlgtm4duel8Question(2, "录音中的采样率通常表示什么？", new _M0TPB5ArrayGsE(["每秒测量声音信号的次数", "麦克风的重量", "每分钟播放曲目数", "播放器屏幕亮度"], 4), 0, "数字音频采样率通常以 Hz 计，指每秒采样次数。"), new _M0TP215xzy65316_2dlgtm4duel8Question(2, "乐团正式排练中“合奏”的核心目的是什么？", new _M0TPB5ArrayGsE(["同时演奏并协调各声部", "只听录音不演奏", "把所有乐器换成同一种", "随意忽略节拍"], 4), 0, "合奏强调多位表演者的同步、配合及整体表达。"), new _M0TP215xzy65316_2dlgtm4duel8Question(2, "把一段音乐改编成给不同乐器演奏的版本，常涉及什么工作？", new _M0TPB5ArrayGsE(["配器或编曲", "录入电话号码", "调节舞台亮度", "固定所有音量"], 4), 0, "配器与编曲涉及乐器选择、声部安排和表达方式。")], 48);
var _M0MPC16string6String4trimN6recordS417 = new _M0TPC16string10StringView("\t\n\r ", 0, 4);
function _M0MPC15array5Array6bufferGRP215xzy65316_2dlgtm4duel8QuestionE(self) {
  return self.buf;
}
function _M0MPC15array5Array6bufferGiE(self) {
  return self.buf;
}
function _M0MPB18UninitializedArray6lengthGiE(self) {
  return self.length;
}
function _M0MPB18UninitializedArray6lengthGsE(self) {
  return self.length;
}
function _M0MPC15array10FixedArray12unsafe__blitGRPB17UnsafeMaybeUninitGRPB5ArrayGiEEE(dst, dst_offset, src, src_offset, len) {
  if (dst === src && dst_offset < src_offset) {
    let _tmp = 0;
    while (true) {
      const i = _tmp;
      if (i < len) {
        const _tmp$2 = dst_offset + i | 0;
        const _tmp$3 = src_offset + i | 0;
        if (_tmp$2 >>> 0 < dst.length) {
          dst[_tmp$2] = _tmp$3 >>> 0 < src.length ? src[_tmp$3] : $oob();
        } else {
          $oob();
        }
        _tmp = i + 1 | 0;
        continue;
      } else {
        return;
      }
    }
  } else {
    let _tmp = len - 1 | 0;
    let _tmp$2 = len > 0;
    while (true) {
      const i = _tmp;
      const _more = _tmp$2;
      if (_more) {
        const _tmp$3 = dst_offset + i | 0;
        const _tmp$4 = src_offset + i | 0;
        if (_tmp$3 >>> 0 < dst.length) {
          dst[_tmp$3] = _tmp$4 >>> 0 < src.length ? src[_tmp$4] : $oob();
        } else {
          $oob();
        }
        _tmp = i - 1 | 0;
        _tmp$2 = i > 0;
        continue;
      } else {
        return;
      }
    }
  }
}
function _M0MPC15array10FixedArray12unsafe__blitGRPB17UnsafeMaybeUninitGiEE(dst, dst_offset, src, src_offset, len) {
  if (dst === src && dst_offset < src_offset) {
    let _tmp = 0;
    while (true) {
      const i = _tmp;
      if (i < len) {
        const _tmp$2 = dst_offset + i | 0;
        const _tmp$3 = src_offset + i | 0;
        if (_tmp$2 >>> 0 < dst.length) {
          dst[_tmp$2] = _tmp$3 >>> 0 < src.length ? src[_tmp$3] : $oob();
        } else {
          $oob();
        }
        _tmp = i + 1 | 0;
        continue;
      } else {
        return;
      }
    }
  } else {
    let _tmp = len - 1 | 0;
    let _tmp$2 = len > 0;
    while (true) {
      const i = _tmp;
      const _more = _tmp$2;
      if (_more) {
        const _tmp$3 = dst_offset + i | 0;
        const _tmp$4 = src_offset + i | 0;
        if (_tmp$3 >>> 0 < dst.length) {
          dst[_tmp$3] = _tmp$4 >>> 0 < src.length ? src[_tmp$4] : $oob();
        } else {
          $oob();
        }
        _tmp = i - 1 | 0;
        _tmp$2 = i > 0;
        continue;
      } else {
        return;
      }
    }
  }
}
function _M0MPB18UninitializedArray12unsafe__blitGiE(dst, dst_offset, src, src_offset, len) {
  _M0MPC15array10FixedArray12unsafe__blitGRPB17UnsafeMaybeUninitGiEE(dst, dst_offset, src, src_offset, len);
}
function _M0MPB18UninitializedArray12unsafe__blitGsE(dst, dst_offset, src, src_offset, len) {
  _M0MPC15array10FixedArray12unsafe__blitGRPB17UnsafeMaybeUninitGRPB5ArrayGiEEE(dst, dst_offset, src, src_offset, len);
}
function _M0MPB18UninitializedArray23unsafe__make__and__blitGiE(src, allocate_len, src_offset, dst_offset, blit_len) {
  const dst = new Array(allocate_len);
  _M0MPB18UninitializedArray12unsafe__blitGiE(dst, dst_offset, src, src_offset, blit_len);
  return dst;
}
function _M0MPB18UninitializedArray23unsafe__make__and__blitGsE(src, allocate_len, src_offset, dst_offset, blit_len) {
  const dst = new Array(allocate_len);
  _M0MPB18UninitializedArray12unsafe__blitGsE(dst, dst_offset, src, src_offset, blit_len);
  return dst;
}
function _M0FPB11range__fits(offset, len, length) {
  return offset >= 0 && offset <= (length - len | 0);
}
function _M0MPB13StringBuilder13write__objectGiE(self, obj) {
  _M0IP016_24default__implPB4Show6outputGiE(obj, { self: self, method_table: _M0FP092moonbitlang_2fcore_2fbuiltin_2fStringBuilder_24as_24_40moonbitlang_2fcore_2fbuiltin_2eLogger });
}
function _M0MPB18UninitializedArray23make__and__blit_2einnerGiE(src, allocate_len, len, src_offset, dst_offset) {
  if (allocate_len >= 0 && (len >= 0 && (_M0FPB11range__fits(src_offset, len, _M0MPB18UninitializedArray6lengthGiE(src)) && _M0FPB11range__fits(dst_offset, len, allocate_len)))) {
    return _M0MPB18UninitializedArray23unsafe__make__and__blitGiE(src, allocate_len, src_offset, dst_offset, len);
  } else {
    const _string_builder = _M0MPB13StringBuilder21StringBuilder_2einner(8);
    _M0IPB13StringBuilderPB6Logger13write__string(_string_builder, "bounds check failed: allocate_len = ");
    _M0MPB13StringBuilder13write__objectGiE(_string_builder, allocate_len);
    _M0IPB13StringBuilderPB6Logger13write__string(_string_builder, ", src_offset = ");
    _M0MPB13StringBuilder13write__objectGiE(_string_builder, src_offset);
    _M0IPB13StringBuilderPB6Logger13write__string(_string_builder, ", dst_offset = ");
    _M0MPB13StringBuilder13write__objectGiE(_string_builder, dst_offset);
    _M0IPB13StringBuilderPB6Logger13write__string(_string_builder, ", len = ");
    _M0MPB13StringBuilder13write__objectGiE(_string_builder, len);
    _M0IPB13StringBuilderPB6Logger13write__string(_string_builder, ", src.length = ");
    _M0MPB13StringBuilder13write__objectGiE(_string_builder, _M0MPB18UninitializedArray6lengthGiE(src));
    return $panic(_M0MPB13StringBuilder10to__string(_string_builder));
  }
}
function _M0MPB18UninitializedArray23make__and__blit_2einnerGsE(src, allocate_len, len, src_offset, dst_offset) {
  if (allocate_len >= 0 && (len >= 0 && (_M0FPB11range__fits(src_offset, len, _M0MPB18UninitializedArray6lengthGsE(src)) && _M0FPB11range__fits(dst_offset, len, allocate_len)))) {
    return _M0MPB18UninitializedArray23unsafe__make__and__blitGsE(src, allocate_len, src_offset, dst_offset, len);
  } else {
    const _string_builder = _M0MPB13StringBuilder21StringBuilder_2einner(8);
    _M0IPB13StringBuilderPB6Logger13write__string(_string_builder, "bounds check failed: allocate_len = ");
    _M0MPB13StringBuilder13write__objectGiE(_string_builder, allocate_len);
    _M0IPB13StringBuilderPB6Logger13write__string(_string_builder, ", src_offset = ");
    _M0MPB13StringBuilder13write__objectGiE(_string_builder, src_offset);
    _M0IPB13StringBuilderPB6Logger13write__string(_string_builder, ", dst_offset = ");
    _M0MPB13StringBuilder13write__objectGiE(_string_builder, dst_offset);
    _M0IPB13StringBuilderPB6Logger13write__string(_string_builder, ", len = ");
    _M0MPB13StringBuilder13write__objectGiE(_string_builder, len);
    _M0IPB13StringBuilderPB6Logger13write__string(_string_builder, ", src.length = ");
    _M0MPB13StringBuilder13write__objectGiE(_string_builder, _M0MPB18UninitializedArray6lengthGsE(src));
    return $panic(_M0MPB13StringBuilder10to__string(_string_builder));
  }
}
function _M0MPC13int3Int16unsafe__to__char(self) {
  return self;
}
function _M0MPB13StringBuilder21StringBuilder_2einner(capacity) {
  return capacity >= 0 ? new _M0TPB13StringBuilder("") : $panic("capacity must be non-negative");
}
function _M0MPB13StringBuilder10to__string(self) {
  return self.val;
}
function _M0IPB13StringBuilderPB6Logger11write__char(self, ch) {
  self.val = `${self.val}${String.fromCodePoint(ch)}`;
}
function _M0IPB13StringBuilderPB6Logger13write__string(self, str) {
  self.val = `${self.val}${str}`;
}
function _M0MPC16uint166UInt1622is__leading__surrogate(self) {
  return self >= 55296 && self <= 56319;
}
function _M0MPC16uint166UInt1623is__trailing__surrogate(self) {
  return self >= 56320 && self <= 57343;
}
function _M0FPB32code__point__of__surrogate__pair(leading, trailing) {
  return (((Math.imul(leading - 55296 | 0, 1024) | 0) + trailing | 0) - 56320 | 0) + 65536 | 0;
}
function _M0MPC16uint166UInt1616unsafe__to__char(self) {
  return self;
}
function _M0MPC16string6String16unsafe__char__at(self, index) {
  const c1 = self.charCodeAt(index);
  if (_M0MPC16uint166UInt1622is__leading__surrogate(c1)) {
    const c2 = self.charCodeAt(index + 1 | 0);
    return _M0FPB32code__point__of__surrogate__pair(c1, c2);
  } else {
    return _M0MPC16uint166UInt1616unsafe__to__char(c1);
  }
}
function _M0MPC16string6String26unsafe__clamp__end__offset(self, base, lo, end_bound, end) {
  const rel_lo = lo - base | 0;
  const len = end_bound - base | 0;
  if (end <= rel_lo) {
    return lo;
  } else {
    if (end >= len) {
      return end_bound;
    } else {
      const pos = base + end | 0;
      return _M0MPC16uint166UInt1623is__trailing__surrogate(self.charCodeAt(pos)) && _M0MPC16uint166UInt1622is__leading__surrogate(self.charCodeAt(pos - 1 | 0)) ? pos - 1 | 0 : pos;
    }
  }
}
function _M0MPC16string6String28unsafe__clamp__start__offset(self, base, end_bound, start) {
  const len = end_bound - base | 0;
  if (start <= 0) {
    return base;
  } else {
    if (start >= len) {
      return end_bound;
    } else {
      const pos = base + start | 0;
      return _M0MPC16uint166UInt1623is__trailing__surrogate(self.charCodeAt(pos)) && _M0MPC16uint166UInt1622is__leading__surrogate(self.charCodeAt(pos - 1 | 0)) ? pos + 1 | 0 : pos;
    }
  }
}
function _M0MPC16uint166UInt168to__uint(self) {
  return self;
}
function _M0IP016_24default__implPB2Eq10not__equalGsE(x, y) {
  return !(x === y);
}
function _M0IP016_24default__implPB6Logger28write__string__interpolationGRPB13StringBuilderE(self, show) {
  show.method_table.method_0(show.self, { self: self, method_table: _M0FP092moonbitlang_2fcore_2fbuiltin_2fStringBuilder_24as_24_40moonbitlang_2fcore_2fbuiltin_2eLogger });
}
function _M0IP016_24default__implPB6Logger5writeGRPB13StringBuilderE(self, show) {
  show.method_table.method_0(show.self, { self: self, method_table: _M0FP092moonbitlang_2fcore_2fbuiltin_2fStringBuilder_24as_24_40moonbitlang_2fcore_2fbuiltin_2eLogger });
}
function _M0IP016_24default__implPB6Logger16write__substringGRPB13StringBuilderE(self, value, start, len) {
  const _bind = start + len | 0;
  const _bind$2 = value.length;
  const _bind$3 = _M0MPC16string6String28unsafe__clamp__start__offset(value, 0, _bind$2, start);
  const _bind$4 = _M0MPC16string6String26unsafe__clamp__end__offset(value, 0, _bind$3, _bind$2, _bind);
  _M0IPB13StringBuilderPB6Logger11write__view(self, new _M0TPC16string10StringView(value, _bind$3, _bind$4));
}
function _M0MPC16string10StringView4data(self) {
  return self.str;
}
function _M0MPC16string10StringView13start__offset(self) {
  return self.start;
}
function _M0IP016_24default__implPB4Show6outputGiE(self, logger) {
  logger.method_table.method_0(logger.self, _M0IPC13int3IntPB4Show10to__string(self));
}
function _M0MPC13int3Int18to__string_2einner(self, radix) {
  return _M0FPB19int__to__string__js(self, radix);
}
function _M0MPC16string10StringView9to__owned(self) {
  return self.str.substring(self.start, self.end);
}
function _M0MPC16string6String31offset__of__nth__char__backward(self, n, start_offset, end_offset) {
  let _tmp = end_offset;
  let _tmp$2 = 0;
  while (true) {
    const utf16_offset = _tmp;
    const char_count = _tmp$2;
    if ((utf16_offset - 1 | 0) >= start_offset && char_count < n) {
      const c = self.charCodeAt(utf16_offset - 1 | 0);
      if (_M0MPC16uint166UInt1623is__trailing__surrogate(c)) {
        _tmp = utf16_offset - 2 | 0;
        _tmp$2 = char_count + 1 | 0;
        continue;
      } else {
        _tmp = utf16_offset - 1 | 0;
        _tmp$2 = char_count + 1 | 0;
        continue;
      }
    } else {
      return char_count < n || utf16_offset < start_offset ? undefined : utf16_offset;
    }
  }
}
function _M0MPC16string6String30offset__of__nth__char__forward(self, n, start_offset, end_offset) {
  if (start_offset >= 0 && start_offset <= end_offset) {
    let _tmp = start_offset;
    let _tmp$2 = 0;
    while (true) {
      const utf16_offset = _tmp;
      const char_count = _tmp$2;
      if (utf16_offset < end_offset && char_count < n) {
        const c = self.charCodeAt(utf16_offset);
        if (_M0MPC16uint166UInt1622is__leading__surrogate(c)) {
          _tmp = utf16_offset + 2 | 0;
          _tmp$2 = char_count + 1 | 0;
          continue;
        } else {
          _tmp = utf16_offset + 1 | 0;
          _tmp$2 = char_count + 1 | 0;
          continue;
        }
      } else {
        return char_count < n || utf16_offset >= end_offset ? undefined : utf16_offset;
      }
    }
  } else {
    return $panic("Invalid start index");
  }
}
function _M0MPC16string6String29offset__of__nth__char_2einner(self, i, start, end) {
  let end$2;
  if (end === undefined) {
    end$2 = self.length;
  } else {
    const _Some = end;
    end$2 = _Some;
  }
  return i >= 0 ? _M0MPC16string6String30offset__of__nth__char__forward(self, i, start, end$2) : i < (start - end$2 | 0) ? undefined : _M0MPC16string6String31offset__of__nth__char__backward(self, -i | 0, start, end$2);
}
function _M0IPB13StringBuilderPB6Logger11write__view(self, str) {
  self.val = `${self.val}${_M0MPC16string10StringView9to__owned(str)}`;
}
function _M0MPC14char4Char10utf16__len(self) {
  const code = self;
  return code <= 65535 ? 1 : 2;
}
function _M0MPC16string10StringView8find__by(self, pred) {
  const _bind = self.str;
  const _bind$2 = self.start;
  const _bind$3 = self.end;
  let _tmp = _bind$2;
  let _tmp$2 = 0;
  while (true) {
    const _string_index = _tmp;
    const offset = _tmp$2;
    if (_string_index < _bind$3) {
      let _decoded_next_string_index;
      let _decoded_char;
      _L: {
        const _bind$4 = _bind.charCodeAt(_string_index);
        if (_bind$4 >= 55296 && _bind$4 <= 56319 && (_string_index + 1 | 0) < _bind$3) {
          const _bind$5 = _bind.charCodeAt(_string_index + 1 | 0);
          if (_bind$5 >= 56320 && _bind$5 <= 57343) {
            _decoded_next_string_index = _string_index + 2 | 0;
            _decoded_char = _M0MPC13int3Int16unsafe__to__char((((Math.imul(_bind$4 - 55296 | 0, 1024) | 0) + _bind$5 | 0) - 56320 | 0) + 65536 | 0);
            break _L;
          } else {
            _decoded_next_string_index = _string_index + 1 | 0;
            _decoded_char = _M0MPC13int3Int16unsafe__to__char(_bind$4);
            break _L;
          }
        } else {
          _decoded_next_string_index = _string_index + 1 | 0;
          _decoded_char = _M0MPC13int3Int16unsafe__to__char(_bind$4);
          break _L;
        }
      }
      if (pred(_decoded_char)) {
        return offset;
      }
      _tmp = _decoded_next_string_index;
      _tmp$2 = offset + _M0MPC14char4Char10utf16__len(_decoded_char) | 0;
      continue;
    } else {
      return undefined;
    }
  }
}
function _M0MPC16string6String8find__by(self, pred) {
  return _M0MPC16string10StringView8find__by(new _M0TPC16string10StringView(self, 0, self.length), pred);
}
function _M0MPC15array5Array6lengthGRP215xzy65316_2dlgtm4duel8QuestionE(self) {
  return self.len;
}
function _M0MPC15array5Array6lengthGiE(self) {
  return self.len;
}
function _M0FPB23array__growth__capacity(current, len, required) {
  if (required < len) {
    $panic("Array capacity overflow");
  }
  const start = current === 0 ? 8 : current;
  let _tmp = start;
  while (true) {
    const space = _tmp;
    if (space < required) {
      const next = Math.imul(space, 2) | 0;
      if (next <= space) {
        return required;
      }
      _tmp = next;
      continue;
    } else {
      return space;
    }
  }
}
function _M0MPC15array5Array8capacityGiE(self) {
  return _M0MPC15array5Array6bufferGiE(self).length;
}
function _M0MPC15array5Array8capacityGsE(self) {
  return _M0MPC15array5Array6bufferGRP215xzy65316_2dlgtm4duel8QuestionE(self).length;
}
function _M0MPC15array5Array14resize__bufferGiE(self, new_capacity) {
  const old_buf = self.buf;
  self.buf = [];
  const len = self.len;
  const copy_len = len < new_capacity ? len : new_capacity;
  const new_buf = _M0MPB18UninitializedArray23make__and__blit_2einnerGiE(old_buf, new_capacity, copy_len, 0, 0);
  self.buf = new_buf;
}
function _M0MPC15array5Array14resize__bufferGsE(self, new_capacity) {
  const old_buf = self.buf;
  self.buf = [];
  const len = self.len;
  const copy_len = len < new_capacity ? len : new_capacity;
  const new_buf = _M0MPB18UninitializedArray23make__and__blit_2einnerGsE(old_buf, new_capacity, copy_len, 0, 0);
  self.buf = new_buf;
}
function _M0MPC15array5Array7reallocGiE(self, required) {
  const old_cap = _M0MPC15array5Array8capacityGiE(self);
  const new_cap = _M0FPB23array__growth__capacity(old_cap, self.len, required);
  _M0MPC15array5Array14resize__bufferGiE(self, new_cap);
}
function _M0MPC15array5Array7reallocGsE(self, required) {
  const old_cap = _M0MPC15array5Array8capacityGsE(self);
  const new_cap = _M0FPB23array__growth__capacity(old_cap, self.len, required);
  _M0MPC15array5Array14resize__bufferGsE(self, new_cap);
}
function _M0MPC15array5Array4pushGiE(self, value) {
  if (self.len === _M0MPC15array5Array6bufferGiE(self).length) {
    _M0MPC15array5Array7reallocGiE(self, self.len + 1 | 0);
  }
  const length = self.len;
  self.buf[length] = value;
  self.len = length + 1 | 0;
}
function _M0MPC15array5Array4pushGsE(self, value) {
  if (self.len === _M0MPC15array5Array6bufferGRP215xzy65316_2dlgtm4duel8QuestionE(self).length) {
    _M0MPC15array5Array7reallocGsE(self, self.len + 1 | 0);
  }
  const length = self.len;
  self.buf[length] = value;
  self.len = length + 1 | 0;
}
function _M0FPB36string__contains__code__unit__scalar(str, start, end, code) {
  let _tmp = start;
  while (true) {
    const i = _tmp;
    if (i < end) {
      if (str.charCodeAt(i) === code) {
        return true;
      }
      _tmp = i + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return false;
}
function _M0FPB28string__contains__code__unit(str, start, end, code) {
  return _M0FPB36string__contains__code__unit__scalar(str, start, end, code);
}
function _M0MPC16string10StringView20contains__code__unit(self, code) {
  return _M0FPB28string__contains__code__unit(self.str, self.start, self.end, code);
}
function _M0MPC14char4Char8to__uint(self) {
  return self;
}
function _M0FPB23build__ascii__char__set(chars) {
  let bits0 = 0;
  let bits1 = 0;
  let bits2 = 0;
  let bits3 = 0;
  const _bind = chars.str;
  const _bind$2 = chars.start;
  const _bind$3 = chars.end;
  let _tmp = _bind$2;
  while (true) {
    const _string_index = _tmp;
    if (_string_index < _bind$3) {
      let _decoded_next_string_index;
      let _decoded_char;
      _L: {
        const _bind$4 = _bind.charCodeAt(_string_index);
        if (_bind$4 >= 55296 && _bind$4 <= 56319 && (_string_index + 1 | 0) < _bind$3) {
          const _bind$5 = _bind.charCodeAt(_string_index + 1 | 0);
          if (_bind$5 >= 56320 && _bind$5 <= 57343) {
            _decoded_next_string_index = _string_index + 2 | 0;
            _decoded_char = _M0MPC13int3Int16unsafe__to__char((((Math.imul(_bind$4 - 55296 | 0, 1024) | 0) + _bind$5 | 0) - 56320 | 0) + 65536 | 0);
            break _L;
          } else {
            _decoded_next_string_index = _string_index + 1 | 0;
            _decoded_char = _M0MPC13int3Int16unsafe__to__char(_bind$4);
            break _L;
          }
        } else {
          _decoded_next_string_index = _string_index + 1 | 0;
          _decoded_char = _M0MPC13int3Int16unsafe__to__char(_bind$4);
          break _L;
        }
      }
      const code = _M0MPC14char4Char8to__uint(_decoded_char);
      if (code >>> 0 < 128 >>> 0) {
        const bit = 1 << (code & 31);
        const _bind$4 = code >>> 5 | 0;
        switch (_bind$4) {
          case 0: {
            bits0 = bits0 | bit;
            break;
          }
          case 1: {
            bits1 = bits1 | bit;
            break;
          }
          case 2: {
            bits2 = bits2 | bit;
            break;
          }
          default: {
            bits3 = bits3 | bit;
          }
        }
      } else {
        return undefined;
      }
      _tmp = _decoded_next_string_index;
      continue;
    } else {
      break;
    }
  }
  return { _0: bits0, _1: bits1, _2: bits2, _3: bits3 };
}
function _M0FPB26ascii__char__set__contains(bits0, bits1, bits2, bits3, code) {
  if (code >>> 0 < 128 >>> 0) {
    const bit = 1 << (code & 31);
    const _bind = code >>> 5 | 0;
    switch (_bind) {
      case 0: {
        return (bits0 & bit) !== 0;
      }
      case 1: {
        return (bits1 & bit) !== 0;
      }
      case 2: {
        return (bits2 & bit) !== 0;
      }
      default: {
        return (bits3 & bit) !== 0;
      }
    }
  } else {
    return false;
  }
}
function _M0FPB34string__trim__start__ascii__scalar(str, start, end, bits0, bits1, bits2, bits3) {
  let _tmp = start;
  while (true) {
    const pos = _tmp;
    if (pos < end && _M0FPB26ascii__char__set__contains(bits0, bits1, bits2, bits3, _M0MPC16uint166UInt168to__uint(str.charCodeAt(pos)))) {
      _tmp = pos + 1 | 0;
      continue;
    } else {
      return pos;
    }
  }
}
function _M0FPB32string__trim__end__ascii__scalar(str, start, end, bits0, bits1, bits2, bits3) {
  let _tmp = end;
  while (true) {
    const pos = _tmp;
    if (pos > start && _M0FPB26ascii__char__set__contains(bits0, bits1, bits2, bits3, _M0MPC16uint166UInt168to__uint(str.charCodeAt(pos - 1 | 0)))) {
      _tmp = pos - 1 | 0;
      continue;
    } else {
      return pos;
    }
  }
}
function _M0FPB26string__trim__start__ascii(str, start, end, _chars, bits0, bits1, bits2, bits3) {
  return _M0FPB34string__trim__start__ascii__scalar(str, start, end, bits0, bits1, bits2, bits3);
}
function _M0FPB24string__trim__end__ascii(str, start, end, _chars, bits0, bits1, bits2, bits3) {
  return _M0FPB32string__trim__end__ascii__scalar(str, start, end, bits0, bits1, bits2, bits3);
}
function _M0MPC16string10StringView14contains__char(self, c) {
  const len = self.end - self.start | 0;
  if (len > 0) {
    const c$2 = c;
    if (c$2 >= 0 && c$2 <= 65535) {
      return _M0MPC16string10StringView20contains__code__unit(self, c$2 & 65535);
    } else {
      if (c$2 < 0) {
        return false;
      } else {
        if (len >= 2) {
          const adj = c$2 - 65536 | 0;
          const high = 55296 + (adj >> 10) | 0;
          if (high <= 65535) {
            const high$2 = high & 65535;
            const low = (56320 + (adj & 1023) | 0) & 65535;
            let _tmp = 0;
            while (true) {
              const i = _tmp;
              if (i < (len - 1 | 0)) {
                if (self.str.charCodeAt(self.start + i | 0) === high$2) {
                  if (self.str.charCodeAt(self.start + (i + 1 | 0) | 0) === low) {
                    return true;
                  }
                  _tmp = i + 2 | 0;
                  continue;
                }
                _tmp = i + 1 | 0;
                continue;
              } else {
                break;
              }
            }
          } else {
            return false;
          }
        } else {
          return false;
        }
      }
    }
    return false;
  } else {
    return false;
  }
}
function _M0MPC16string10StringView24trim__start__with__chars(self, chars) {
  let _tmp = self;
  while (true) {
    const x = _tmp;
    if ((x.end - x.start | 0) === 0) {
      return x;
    } else {
      const _c = _M0MPC16string6String16unsafe__char__at(x.str, _M0MPC16string6String29offset__of__nth__char_2einner(x.str, 0, x.start, x.end));
      const _tmp$2 = x.str;
      const _bind = _M0MPC16string6String29offset__of__nth__char_2einner(x.str, 1, x.start, x.end);
      let _tmp$3;
      if (_bind === undefined) {
        _tmp$3 = x.end;
      } else {
        const _Some = _bind;
        _tmp$3 = _Some;
      }
      const _x = new _M0TPC16string10StringView(_tmp$2, _tmp$3, x.end);
      if (_M0MPC16string10StringView14contains__char(chars, _c)) {
        _tmp = _x;
        continue;
      } else {
        return x;
      }
    }
  }
}
function _M0MPC16string10StringView22trim__end__with__chars(self, chars) {
  let _tmp = self;
  while (true) {
    const x = _tmp;
    if ((x.end - x.start | 0) === 0) {
      return x;
    } else {
      const _c = _M0MPC16string6String16unsafe__char__at(x.str, _M0MPC16string6String29offset__of__nth__char_2einner(x.str, -1, x.start, x.end));
      const _x = new _M0TPC16string10StringView(x.str, x.start, _M0MPC16string6String29offset__of__nth__char_2einner(x.str, -1, x.start, x.end));
      if (_M0MPC16string10StringView14contains__char(chars, _c)) {
        _tmp = _x;
        continue;
      } else {
        return x;
      }
    }
  }
}
function _M0MPC16string10StringView12trim_2einner(self, chars) {
  const _bind = _M0FPB23build__ascii__char__set(chars);
  if (_bind === undefined) {
    return _M0MPC16string10StringView22trim__end__with__chars(_M0MPC16string10StringView24trim__start__with__chars(self, chars), chars);
  } else {
    const _Some = _bind;
    const _x = _Some;
    const _bits0 = _x._0;
    const _bits1 = _x._1;
    const _bits2 = _x._2;
    const _bits3 = _x._3;
    const start = _M0FPB26string__trim__start__ascii(self.str, self.start, self.end, chars, _bits0, _bits1, _bits2, _bits3);
    const end = _M0FPB24string__trim__end__ascii(self.str, start, self.end, chars, _bits0, _bits1, _bits2, _bits3);
    return new _M0TPC16string10StringView(self.str, start, end);
  }
}
function _M0MPC16string6String12trim_2einner(self, chars) {
  return _M0MPC16string10StringView12trim_2einner(new _M0TPC16string10StringView(self, 0, self.length), chars);
}
function _M0MPC16string6String4trim(self, chars$46$opt) {
  let chars;
  if (chars$46$opt === undefined) {
    chars = _M0MPC16string6String4trimN6recordS417;
  } else {
    const _Some = chars$46$opt;
    chars = _Some;
  }
  return _M0MPC16string6String12trim_2einner(self, chars);
}
function _M0MPC16string6String11trim__space(self) {
  return _M0MPC16string6String4trim(self, undefined);
}
function _M0MPC14char4Char20is__ascii__uppercase(self) {
  return self >= 65 && self <= 90;
}
function _M0MPC16string6String9to__lower(self) {
  const _bind = _M0MPC16string6String8find__by(self, (c) => _M0MPC14char4Char20is__ascii__uppercase(c));
  if (_bind === undefined) {
    return self;
  } else {
    const _Some = _bind;
    const _idx = _Some;
    const buf = _M0MPB13StringBuilder21StringBuilder_2einner(self.length);
    const head = new _M0TPC16string10StringView(self, 0, _idx);
    _M0IP016_24default__implPB6Logger16write__substringGRPB13StringBuilderE(buf, _M0MPC16string10StringView4data(head), _M0MPC16string10StringView13start__offset(head), _idx);
    const _bind_end = self.length;
    let _tmp = _idx;
    while (true) {
      const _string_index = _tmp;
      if (_string_index < _bind_end) {
        let _decoded_next_string_index;
        let _decoded_char;
        _L: {
          const _bind$2 = self.charCodeAt(_string_index);
          if (_bind$2 >= 55296 && _bind$2 <= 56319 && (_string_index + 1 | 0) < _bind_end) {
            const _bind$3 = self.charCodeAt(_string_index + 1 | 0);
            if (_bind$3 >= 56320 && _bind$3 <= 57343) {
              _decoded_next_string_index = _string_index + 2 | 0;
              _decoded_char = _M0MPC13int3Int16unsafe__to__char((((Math.imul(_bind$2 - 55296 | 0, 1024) | 0) + _bind$3 | 0) - 56320 | 0) + 65536 | 0);
              break _L;
            } else {
              _decoded_next_string_index = _string_index + 1 | 0;
              _decoded_char = _M0MPC13int3Int16unsafe__to__char(_bind$2);
              break _L;
            }
          } else {
            _decoded_next_string_index = _string_index + 1 | 0;
            _decoded_char = _M0MPC13int3Int16unsafe__to__char(_bind$2);
            break _L;
          }
        }
        if (_M0MPC14char4Char20is__ascii__uppercase(_decoded_char)) {
          _M0IPB13StringBuilderPB6Logger11write__char(buf, _decoded_char + 32 | 0);
        } else {
          _M0IPB13StringBuilderPB6Logger11write__char(buf, _decoded_char);
        }
        _tmp = _decoded_next_string_index;
        continue;
      } else {
        break;
      }
    }
    return _M0MPB13StringBuilder10to__string(buf);
  }
}
function _M0IPC13int3IntPB4Show10to__string(self) {
  return _M0MPC13int3Int18to__string_2einner(self, 10);
}
function _M0MPC15array5Array2atGRP215xzy65316_2dlgtm4duel8QuestionE(self, index) {
  const len = self.len;
  return index >= 0 && index < len ? _M0MPC15array5Array6bufferGRP215xzy65316_2dlgtm4duel8QuestionE(self)[index] : $panic();
}
function _M0MPC15array5Array2atGiE(self, index) {
  const len = self.len;
  return index >= 0 && index < len ? _M0MPC15array5Array6bufferGiE(self)[index] : $panic();
}
function _M0MPC15array5Array3setGiE(self, index, value) {
  const len = self.len;
  if (index >= 0 && index < len) {
    _M0MPC15array5Array6bufferGiE(self)[index] = value;
    return;
  } else {
    $panic();
    return;
  }
}
function _M0MPC15array5Array3setGsE(self, index, value) {
  const len = self.len;
  if (index >= 0 && index < len) {
    _M0MPC15array5Array6bufferGRP215xzy65316_2dlgtm4duel8QuestionE(self)[index] = value;
    return;
  } else {
    $panic();
    return;
  }
}
function _M0FP215xzy65316_2dlgtm4duel11find__track(id) {
  let _tmp = 0;
  while (true) {
    const i = _tmp;
    if (i < _M0MPC15array5Array6lengthGRP215xzy65316_2dlgtm4duel8QuestionE(_M0FP215xzy65316_2dlgtm4duel7catalog.tracks)) {
      if (_M0MPC15array5Array2atGRP215xzy65316_2dlgtm4duel8QuestionE(_M0FP215xzy65316_2dlgtm4duel7catalog.tracks, i).id === id) {
        return i;
      }
      _tmp = i + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return -1;
}
function _M0FP215xzy65316_2dlgtm4duel14find__category(name) {
  let _tmp = 0;
  while (true) {
    const i = _tmp;
    if (i < _M0MPC15array5Array6lengthGRP215xzy65316_2dlgtm4duel8QuestionE(_M0FP215xzy65316_2dlgtm4duel7catalog.categories)) {
      if (_M0MPC15array5Array2atGRP215xzy65316_2dlgtm4duel8QuestionE(_M0FP215xzy65316_2dlgtm4duel7catalog.categories, i) === name) {
        return i;
      }
      _tmp = i + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return -1;
}
function _M0FP215xzy65316_2dlgtm4duel21song__category__count() {
  return _M0MPC15array5Array6lengthGRP215xzy65316_2dlgtm4duel8QuestionE(_M0FP215xzy65316_2dlgtm4duel7catalog.categories);
}
function _M0FP215xzy65316_2dlgtm4duel18song__category__at(i) {
  return i < 0 || i >= _M0MPC15array5Array6lengthGRP215xzy65316_2dlgtm4duel8QuestionE(_M0FP215xzy65316_2dlgtm4duel7catalog.categories) ? "" : _M0MPC15array5Array2atGRP215xzy65316_2dlgtm4duel8QuestionE(_M0FP215xzy65316_2dlgtm4duel7catalog.categories, i);
}
function _M0FP215xzy65316_2dlgtm4duel4tidy(s) {
  return _M0MPC16string10StringView9to__owned(_M0MPC16string6String11trim__space(s));
}
function _M0FP215xzy65316_2dlgtm4duel12valid__label(s, max) {
  return _M0IP016_24default__implPB2Eq10not__equalGsE(s, "") && s.length <= max;
}
function _M0FP215xzy65316_2dlgtm4duel19song__add__category(name) {
  const name$2 = _M0FP215xzy65316_2dlgtm4duel4tidy(name);
  if (_M0FP215xzy65316_2dlgtm4duel2sg.phase > 0 && _M0FP215xzy65316_2dlgtm4duel2sg.phase < 4) {
    return -3;
  }
  if (!_M0FP215xzy65316_2dlgtm4duel12valid__label(name$2, 50) || (_M0FP215xzy65316_2dlgtm4duel14find__category(name$2) >= 0 || _M0MPC15array5Array6lengthGRP215xzy65316_2dlgtm4duel8QuestionE(_M0FP215xzy65316_2dlgtm4duel7catalog.categories) >= 50)) {
    return -1;
  }
  _M0MPC15array5Array4pushGsE(_M0FP215xzy65316_2dlgtm4duel7catalog.categories, name$2);
  return 0;
}
function _M0FP215xzy65316_2dlgtm4duel22song__rename__category(old, name) {
  const name$2 = _M0FP215xzy65316_2dlgtm4duel4tidy(name);
  if (_M0FP215xzy65316_2dlgtm4duel2sg.phase > 0 && _M0FP215xzy65316_2dlgtm4duel2sg.phase < 4) {
    return -3;
  }
  const i = _M0FP215xzy65316_2dlgtm4duel14find__category(old);
  if (i <= 0 || (!_M0FP215xzy65316_2dlgtm4duel12valid__label(name$2, 50) || _M0FP215xzy65316_2dlgtm4duel14find__category(name$2) >= 0)) {
    return -1;
  }
  _M0MPC15array5Array3setGsE(_M0FP215xzy65316_2dlgtm4duel7catalog.categories, i, name$2);
  let _tmp = 0;
  while (true) {
    const j = _tmp;
    if (j < _M0MPC15array5Array6lengthGRP215xzy65316_2dlgtm4duel8QuestionE(_M0FP215xzy65316_2dlgtm4duel7catalog.tracks)) {
      if (_M0MPC15array5Array2atGRP215xzy65316_2dlgtm4duel8QuestionE(_M0FP215xzy65316_2dlgtm4duel7catalog.tracks, j).category === old) {
        _M0MPC15array5Array2atGRP215xzy65316_2dlgtm4duel8QuestionE(_M0FP215xzy65316_2dlgtm4duel7catalog.tracks, j).category = name$2;
      }
      _tmp = j + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return 0;
}
function _M0FP215xzy65316_2dlgtm4duel22song__remove__category(name) {
  if (_M0FP215xzy65316_2dlgtm4duel2sg.phase > 0 && _M0FP215xzy65316_2dlgtm4duel2sg.phase < 4) {
    return -3;
  }
  const i = _M0FP215xzy65316_2dlgtm4duel14find__category(name);
  if (i <= 0) {
    return -1;
  }
  const next = new _M0TPB5ArrayGsE([], 0);
  let _tmp = 0;
  while (true) {
    const j = _tmp;
    if (j < _M0MPC15array5Array6lengthGRP215xzy65316_2dlgtm4duel8QuestionE(_M0FP215xzy65316_2dlgtm4duel7catalog.categories)) {
      if (j !== i) {
        _M0MPC15array5Array4pushGsE(next, _M0MPC15array5Array2atGRP215xzy65316_2dlgtm4duel8QuestionE(_M0FP215xzy65316_2dlgtm4duel7catalog.categories, j));
      }
      _tmp = j + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  _M0FP215xzy65316_2dlgtm4duel7catalog.categories = next;
  let _tmp$2 = 0;
  while (true) {
    const j = _tmp$2;
    if (j < _M0MPC15array5Array6lengthGRP215xzy65316_2dlgtm4duel8QuestionE(_M0FP215xzy65316_2dlgtm4duel7catalog.tracks)) {
      if (_M0MPC15array5Array2atGRP215xzy65316_2dlgtm4duel8QuestionE(_M0FP215xzy65316_2dlgtm4duel7catalog.tracks, j).category === name) {
        _M0MPC15array5Array2atGRP215xzy65316_2dlgtm4duel8QuestionE(_M0FP215xzy65316_2dlgtm4duel7catalog.tracks, j).category = "未分类";
      }
      _tmp$2 = j + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return 0;
}
function _M0FP215xzy65316_2dlgtm4duel10title__key(s) {
  return _M0MPC16string6String9to__lower(_M0FP215xzy65316_2dlgtm4duel4tidy(s));
}
function _M0FP215xzy65316_2dlgtm4duel16title__available(title, ignore) {
  let _tmp = 0;
  while (true) {
    const i = _tmp;
    if (i < _M0MPC15array5Array6lengthGRP215xzy65316_2dlgtm4duel8QuestionE(_M0FP215xzy65316_2dlgtm4duel7catalog.tracks)) {
      const t = _M0MPC15array5Array2atGRP215xzy65316_2dlgtm4duel8QuestionE(_M0FP215xzy65316_2dlgtm4duel7catalog.tracks, i);
      if (t.id !== ignore && _M0FP215xzy65316_2dlgtm4duel10title__key(t.title) === _M0FP215xzy65316_2dlgtm4duel10title__key(title)) {
        return false;
      }
      _tmp = i + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return true;
}
function _M0FP215xzy65316_2dlgtm4duel15valid__metadata(title, artist, genre, category, ignore) {
  return _M0FP215xzy65316_2dlgtm4duel12valid__label(title, 80) && (_M0FP215xzy65316_2dlgtm4duel12valid__label(artist, 80) && (_M0FP215xzy65316_2dlgtm4duel12valid__label(genre, 50) && (_M0FP215xzy65316_2dlgtm4duel14find__category(category) >= 0 && _M0FP215xzy65316_2dlgtm4duel16title__available(title, ignore))));
}
function _M0FP215xzy65316_2dlgtm4duel16song__add__track(title, artist, genre, category) {
  const title$2 = _M0FP215xzy65316_2dlgtm4duel4tidy(title);
  const artist$2 = _M0FP215xzy65316_2dlgtm4duel4tidy(artist);
  const genre$2 = _M0FP215xzy65316_2dlgtm4duel4tidy(genre);
  const category$2 = _M0FP215xzy65316_2dlgtm4duel4tidy(category);
  if (_M0FP215xzy65316_2dlgtm4duel2sg.phase > 0 && _M0FP215xzy65316_2dlgtm4duel2sg.phase < 4) {
    return -3;
  }
  if (_M0MPC15array5Array6lengthGRP215xzy65316_2dlgtm4duel8QuestionE(_M0FP215xzy65316_2dlgtm4duel7catalog.tracks) >= 200 || !_M0FP215xzy65316_2dlgtm4duel15valid__metadata(title$2, artist$2, genre$2, category$2, -1)) {
    return -1;
  }
  const id = _M0FP215xzy65316_2dlgtm4duel7catalog.next_id;
  _M0FP215xzy65316_2dlgtm4duel7catalog.next_id = id + 1 | 0;
  _M0MPC15array5Array4pushGsE(_M0FP215xzy65316_2dlgtm4duel7catalog.tracks, new _M0TP215xzy65316_2dlgtm4duel5Track(id, title$2, artist$2, genre$2, category$2));
  return id;
}
function _M0FP215xzy65316_2dlgtm4duel17song__edit__track(id, title, artist, genre, category) {
  const title$2 = _M0FP215xzy65316_2dlgtm4duel4tidy(title);
  const artist$2 = _M0FP215xzy65316_2dlgtm4duel4tidy(artist);
  const genre$2 = _M0FP215xzy65316_2dlgtm4duel4tidy(genre);
  const category$2 = _M0FP215xzy65316_2dlgtm4duel4tidy(category);
  if (_M0FP215xzy65316_2dlgtm4duel2sg.phase > 0 && _M0FP215xzy65316_2dlgtm4duel2sg.phase < 4) {
    return -3;
  }
  const i = _M0FP215xzy65316_2dlgtm4duel11find__track(id);
  if (i < 0 || !_M0FP215xzy65316_2dlgtm4duel15valid__metadata(title$2, artist$2, genre$2, category$2, id)) {
    return -1;
  }
  _M0MPC15array5Array3setGsE(_M0FP215xzy65316_2dlgtm4duel7catalog.tracks, i, new _M0TP215xzy65316_2dlgtm4duel5Track(id, title$2, artist$2, genre$2, category$2));
  return 0;
}
function _M0FP215xzy65316_2dlgtm4duel19song__remove__track(id) {
  if (_M0FP215xzy65316_2dlgtm4duel2sg.phase > 0 && _M0FP215xzy65316_2dlgtm4duel2sg.phase < 4) {
    return -3;
  }
  if (_M0FP215xzy65316_2dlgtm4duel11find__track(id) < 0) {
    return -1;
  }
  const next = new _M0TPB5ArrayGRP215xzy65316_2dlgtm4duel5TrackE([], 0);
  let _tmp = 0;
  while (true) {
    const i = _tmp;
    if (i < _M0MPC15array5Array6lengthGRP215xzy65316_2dlgtm4duel8QuestionE(_M0FP215xzy65316_2dlgtm4duel7catalog.tracks)) {
      if (_M0MPC15array5Array2atGRP215xzy65316_2dlgtm4duel8QuestionE(_M0FP215xzy65316_2dlgtm4duel7catalog.tracks, i).id !== id) {
        _M0MPC15array5Array4pushGsE(next, _M0MPC15array5Array2atGRP215xzy65316_2dlgtm4duel8QuestionE(_M0FP215xzy65316_2dlgtm4duel7catalog.tracks, i));
      }
      _tmp = i + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  _M0FP215xzy65316_2dlgtm4duel7catalog.tracks = next;
  return 0;
}
function _M0FP215xzy65316_2dlgtm4duel18song__track__count() {
  return _M0MPC15array5Array6lengthGRP215xzy65316_2dlgtm4duel8QuestionE(_M0FP215xzy65316_2dlgtm4duel7catalog.tracks);
}
function _M0FP215xzy65316_2dlgtm4duel12song__id__at(i) {
  return i < 0 || i >= _M0MPC15array5Array6lengthGRP215xzy65316_2dlgtm4duel8QuestionE(_M0FP215xzy65316_2dlgtm4duel7catalog.tracks) ? -1 : _M0MPC15array5Array2atGRP215xzy65316_2dlgtm4duel8QuestionE(_M0FP215xzy65316_2dlgtm4duel7catalog.tracks, i).id;
}
function _M0FP215xzy65316_2dlgtm4duel11song__title(id) {
  const i = _M0FP215xzy65316_2dlgtm4duel11find__track(id);
  return i < 0 ? "" : _M0MPC15array5Array2atGRP215xzy65316_2dlgtm4duel8QuestionE(_M0FP215xzy65316_2dlgtm4duel7catalog.tracks, i).title;
}
function _M0FP215xzy65316_2dlgtm4duel12song__artist(id) {
  const i = _M0FP215xzy65316_2dlgtm4duel11find__track(id);
  return i < 0 ? "" : _M0MPC15array5Array2atGRP215xzy65316_2dlgtm4duel8QuestionE(_M0FP215xzy65316_2dlgtm4duel7catalog.tracks, i).artist;
}
function _M0FP215xzy65316_2dlgtm4duel11song__genre(id) {
  const i = _M0FP215xzy65316_2dlgtm4duel11find__track(id);
  return i < 0 ? "" : _M0MPC15array5Array2atGRP215xzy65316_2dlgtm4duel8QuestionE(_M0FP215xzy65316_2dlgtm4duel7catalog.tracks, i).genre;
}
function _M0FP215xzy65316_2dlgtm4duel14song__category(id) {
  const i = _M0FP215xzy65316_2dlgtm4duel11find__track(id);
  return i < 0 ? "" : _M0MPC15array5Array2atGRP215xzy65316_2dlgtm4duel8QuestionE(_M0FP215xzy65316_2dlgtm4duel7catalog.tracks, i).category;
}
function _M0FP215xzy65316_2dlgtm4duel8matching(artist, genre, category) {
  const result = new _M0TPB5ArrayGiE([], 0);
  let _tmp = 0;
  while (true) {
    const i = _tmp;
    if (i < _M0MPC15array5Array6lengthGRP215xzy65316_2dlgtm4duel8QuestionE(_M0FP215xzy65316_2dlgtm4duel7catalog.tracks)) {
      const t = _M0MPC15array5Array2atGRP215xzy65316_2dlgtm4duel8QuestionE(_M0FP215xzy65316_2dlgtm4duel7catalog.tracks, i);
      if ((artist === "" || artist === t.artist) && ((genre === "" || genre === t.genre) && (category === "" || category === t.category))) {
        _M0MPC15array5Array4pushGiE(result, t.id);
      }
      _tmp = i + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return result;
}
function _M0FP215xzy65316_2dlgtm4duel17song__pool__count(artist, genre, category) {
  return _M0MPC15array5Array6lengthGiE(_M0FP215xzy65316_2dlgtm4duel8matching(artist, genre, category));
}
function _M0FP215xzy65316_2dlgtm4duel10rand__step(seed) {
  const _tmp = (Math.imul(seed, 25173) | 0) + 13849 | 0;
  if (65521 === 0) {
    $panic();
  }
  return _tmp % 65521 | 0;
}
function _M0FP215xzy65316_2dlgtm4duel12shuffle__ids(input, seed) {
  const copy = new _M0TPB5ArrayGiE([], 0);
  let _tmp = 0;
  while (true) {
    const i = _tmp;
    if (i < _M0MPC15array5Array6lengthGiE(input)) {
      _M0MPC15array5Array4pushGiE(copy, _M0MPC15array5Array2atGiE(input, i));
      _tmp = i + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  if (65521 === 0) {
    $panic();
  }
  const _tmp$2 = (seed % 65521 | 0) + 65521 | 0;
  if (65521 === 0) {
    $panic();
  }
  const r = new _M0TPB8MutLocalGiE(_tmp$2 % 65521 | 0);
  let _tmp$3 = _M0MPC15array5Array6lengthGiE(copy) - 1 | 0;
  while (true) {
    const i = _tmp$3;
    if (i > 0) {
      r.val = _M0FP215xzy65316_2dlgtm4duel10rand__step(r.val);
      const _tmp$4 = r.val;
      const _tmp$5 = i + 1 | 0;
      if (_tmp$5 === 0) {
        $panic();
      }
      const j = _tmp$4 % _tmp$5 | 0;
      const temp = _M0MPC15array5Array2atGiE(copy, i);
      _M0MPC15array5Array3setGiE(copy, i, _M0MPC15array5Array2atGiE(copy, j));
      _M0MPC15array5Array3setGiE(copy, j, temp);
      _tmp$3 = i - 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return copy;
}
function _M0FP215xzy65316_2dlgtm4duel11song__start(players, rounds, level, artist, genre, category, seed) {
  if (players < 1 || (players > 2 || (rounds < 1 || (rounds > 8 || (level < 0 || level > 2))))) {
    return -1;
  }
  const pool = _M0FP215xzy65316_2dlgtm4duel8matching(artist, genre, category);
  const count = level === 0 ? 3 : 4;
  const n = Math.imul(players, rounds) | 0;
  if (_M0MPC15array5Array6lengthGiE(pool) < count || _M0MPC15array5Array6lengthGiE(pool) < n) {
    return -2;
  }
  const order = _M0FP215xzy65316_2dlgtm4duel12shuffle__ids(pool, seed);
  const selected = new _M0TPB5ArrayGiE([], 0);
  const options = new _M0TPB5ArrayGRPB5ArrayGiEE([], 0);
  if (65521 === 0) {
    $panic();
  }
  const _tmp = (seed % 65521 | 0) + 65521 | 0;
  if (65521 === 0) {
    $panic();
  }
  const r = new _M0TPB8MutLocalGiE(_tmp % 65521 | 0);
  let _tmp$2 = 0;
  while (true) {
    const i = _tmp$2;
    if (i < n) {
      const correct = _M0MPC15array5Array2atGiE(order, i);
      _M0MPC15array5Array4pushGiE(selected, correct);
      const others = new _M0TPB5ArrayGiE([], 0);
      let _tmp$3 = 0;
      while (true) {
        const j = _tmp$3;
        if (j < _M0MPC15array5Array6lengthGiE(pool)) {
          if (_M0MPC15array5Array2atGiE(pool, j) !== correct) {
            _M0MPC15array5Array4pushGiE(others, _M0MPC15array5Array2atGiE(pool, j));
          }
          _tmp$3 = j + 1 | 0;
          continue;
        } else {
          break;
        }
      }
      r.val = _M0FP215xzy65316_2dlgtm4duel10rand__step(r.val);
      const shuffled = _M0FP215xzy65316_2dlgtm4duel12shuffle__ids(others, r.val);
      const candidate = new _M0TPB5ArrayGiE([correct], 1);
      let _tmp$4 = 0;
      while (true) {
        const j = _tmp$4;
        if (j < (count - 1 | 0)) {
          _M0MPC15array5Array4pushGiE(candidate, _M0MPC15array5Array2atGiE(shuffled, j));
          _tmp$4 = j + 1 | 0;
          continue;
        } else {
          break;
        }
      }
      r.val = _M0FP215xzy65316_2dlgtm4duel10rand__step(r.val);
      _M0MPC15array5Array4pushGsE(options, _M0FP215xzy65316_2dlgtm4duel12shuffle__ids(candidate, r.val));
      _tmp$2 = i + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  _M0FP215xzy65316_2dlgtm4duel2sg.phase = 1;
  _M0FP215xzy65316_2dlgtm4duel2sg.players = players;
  _M0FP215xzy65316_2dlgtm4duel2sg.starter = 0;
  _M0FP215xzy65316_2dlgtm4duel2sg.turns = n;
  _M0FP215xzy65316_2dlgtm4duel2sg.cursor = 0;
  _M0FP215xzy65316_2dlgtm4duel2sg.level = level;
  _M0FP215xzy65316_2dlgtm4duel2sg.clip_ms = level === 0 ? 12000 : level === 1 ? 7000 : 3000;
  _M0FP215xzy65316_2dlgtm4duel2sg.limit_ms = level === 0 ? 20000 : level === 1 ? 15000 : 10000;
  _M0FP215xzy65316_2dlgtm4duel2sg.order = selected;
  _M0FP215xzy65316_2dlgtm4duel2sg.opts = options;
  _M0FP215xzy65316_2dlgtm4duel2sg.score = new _M0TPB5ArrayGiE([0, 0], 2);
  _M0FP215xzy65316_2dlgtm4duel2sg.hits = new _M0TPB5ArrayGiE([0, 0], 2);
  _M0FP215xzy65316_2dlgtm4duel2sg.done = new _M0TPB5ArrayGiE([0, 0], 2);
  _M0FP215xzy65316_2dlgtm4duel2sg.last = 0;
  return 0;
}
function _M0FP215xzy65316_2dlgtm4duel12song__cancel() {
  _M0FP215xzy65316_2dlgtm4duel2sg.phase = 0;
  _M0FP215xzy65316_2dlgtm4duel2sg.turns = 0;
  _M0FP215xzy65316_2dlgtm4duel2sg.cursor = 0;
  _M0FP215xzy65316_2dlgtm4duel2sg.order = new _M0TPB5ArrayGiE([], 0);
  _M0FP215xzy65316_2dlgtm4duel2sg.opts = new _M0TPB5ArrayGRPB5ArrayGiEE([], 0);
}
function _M0FP215xzy65316_2dlgtm4duel11song__phase() {
  return _M0FP215xzy65316_2dlgtm4duel2sg.phase;
}
function _M0FP215xzy65316_2dlgtm4duel18song__set__starter(player) {
  if (_M0FP215xzy65316_2dlgtm4duel2sg.phase !== 1 || (_M0FP215xzy65316_2dlgtm4duel2sg.cursor !== 0 || (player < 0 || player >= _M0FP215xzy65316_2dlgtm4duel2sg.players))) {
    return -1;
  }
  _M0FP215xzy65316_2dlgtm4duel2sg.starter = player;
  return 0;
}
function _M0FP215xzy65316_2dlgtm4duel21song__current__player() {
  const _tmp = _M0FP215xzy65316_2dlgtm4duel2sg.cursor + _M0FP215xzy65316_2dlgtm4duel2sg.starter | 0;
  const _tmp$2 = _M0FP215xzy65316_2dlgtm4duel2sg.players;
  if (_tmp$2 === 0) {
    $panic();
  }
  return _tmp % _tmp$2 | 0;
}
function _M0FP215xzy65316_2dlgtm4duel11song__round() {
  const _tmp = _M0FP215xzy65316_2dlgtm4duel2sg.cursor;
  const _tmp$2 = _M0FP215xzy65316_2dlgtm4duel2sg.players;
  if (_tmp$2 === 0) {
    $panic();
  }
  return (_tmp / _tmp$2 | 0) + 1 | 0;
}
function _M0FP215xzy65316_2dlgtm4duel11song__turns() {
  return _M0FP215xzy65316_2dlgtm4duel2sg.turns;
}
function _M0FP215xzy65316_2dlgtm4duel13song__players() {
  return _M0FP215xzy65316_2dlgtm4duel2sg.players;
}
function _M0FP215xzy65316_2dlgtm4duel14song__clip__ms() {
  return _M0FP215xzy65316_2dlgtm4duel2sg.clip_ms;
}
function _M0FP215xzy65316_2dlgtm4duel15song__limit__ms() {
  return _M0FP215xzy65316_2dlgtm4duel2sg.limit_ms;
}
function _M0FP215xzy65316_2dlgtm4duel17song__current__id() {
  return _M0FP215xzy65316_2dlgtm4duel2sg.cursor < _M0FP215xzy65316_2dlgtm4duel2sg.turns ? _M0MPC15array5Array2atGiE(_M0FP215xzy65316_2dlgtm4duel2sg.order, _M0FP215xzy65316_2dlgtm4duel2sg.cursor) : -1;
}
function _M0FP215xzy65316_2dlgtm4duel19song__option__count() {
  return _M0FP215xzy65316_2dlgtm4duel2sg.cursor < _M0FP215xzy65316_2dlgtm4duel2sg.turns ? _M0MPC15array5Array6lengthGiE(_M0MPC15array5Array2atGRP215xzy65316_2dlgtm4duel8QuestionE(_M0FP215xzy65316_2dlgtm4duel2sg.opts, _M0FP215xzy65316_2dlgtm4duel2sg.cursor)) : 0;
}
function _M0FP215xzy65316_2dlgtm4duel19song__option__title(i) {
  if (_M0FP215xzy65316_2dlgtm4duel2sg.phase !== 2 && _M0FP215xzy65316_2dlgtm4duel2sg.phase !== 3 || (i < 0 || i >= _M0FP215xzy65316_2dlgtm4duel19song__option__count())) {
    return "";
  }
  return _M0FP215xzy65316_2dlgtm4duel11song__title(_M0MPC15array5Array2atGiE(_M0MPC15array5Array2atGRP215xzy65316_2dlgtm4duel8QuestionE(_M0FP215xzy65316_2dlgtm4duel2sg.opts, _M0FP215xzy65316_2dlgtm4duel2sg.cursor), i));
}
function _M0FP215xzy65316_2dlgtm4duel19song__answer__index() {
  let _tmp = 0;
  while (true) {
    const i = _tmp;
    if (i < _M0FP215xzy65316_2dlgtm4duel19song__option__count()) {
      if (_M0MPC15array5Array2atGiE(_M0MPC15array5Array2atGRP215xzy65316_2dlgtm4duel8QuestionE(_M0FP215xzy65316_2dlgtm4duel2sg.opts, _M0FP215xzy65316_2dlgtm4duel2sg.cursor), i) === _M0FP215xzy65316_2dlgtm4duel17song__current__id()) {
        return i;
      }
      _tmp = i + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return -1;
}
function _M0FP215xzy65316_2dlgtm4duel12song__reveal() {
  return _M0FP215xzy65316_2dlgtm4duel2sg.phase === 3 ? _M0FP215xzy65316_2dlgtm4duel19song__answer__index() : -1;
}
function _M0FP215xzy65316_2dlgtm4duel11song__ready(player) {
  if (_M0FP215xzy65316_2dlgtm4duel2sg.phase !== 1 || player !== _M0FP215xzy65316_2dlgtm4duel21song__current__player()) {
    return -1;
  }
  _M0FP215xzy65316_2dlgtm4duel2sg.phase = 2;
  return 0;
}
function _M0FP215xzy65316_2dlgtm4duel12song__submit(player, choice, elapsed) {
  if (_M0FP215xzy65316_2dlgtm4duel2sg.phase !== 2 || (player !== _M0FP215xzy65316_2dlgtm4duel21song__current__player() || (choice < -1 || (choice >= _M0FP215xzy65316_2dlgtm4duel19song__option__count() || elapsed < 0)))) {
    return -1;
  }
  const hit = choice >= 0 && (elapsed < _M0FP215xzy65316_2dlgtm4duel2sg.limit_ms && choice === _M0FP215xzy65316_2dlgtm4duel19song__answer__index());
  const points = hit ? 100 : 0;
  if (hit) {
    _M0MPC15array5Array3setGiE(_M0FP215xzy65316_2dlgtm4duel2sg.hits, player, _M0MPC15array5Array2atGiE(_M0FP215xzy65316_2dlgtm4duel2sg.hits, player) + 1 | 0);
  }
  _M0MPC15array5Array3setGiE(_M0FP215xzy65316_2dlgtm4duel2sg.score, player, _M0MPC15array5Array2atGiE(_M0FP215xzy65316_2dlgtm4duel2sg.score, player) + points | 0);
  _M0MPC15array5Array3setGiE(_M0FP215xzy65316_2dlgtm4duel2sg.done, player, _M0MPC15array5Array2atGiE(_M0FP215xzy65316_2dlgtm4duel2sg.done, player) + 1 | 0);
  _M0FP215xzy65316_2dlgtm4duel2sg.last = points;
  _M0FP215xzy65316_2dlgtm4duel2sg.phase = 3;
  return points;
}
function _M0FP215xzy65316_2dlgtm4duel13song__advance() {
  if (_M0FP215xzy65316_2dlgtm4duel2sg.phase !== 3) {
    return -1;
  }
  _M0FP215xzy65316_2dlgtm4duel2sg.cursor = _M0FP215xzy65316_2dlgtm4duel2sg.cursor + 1 | 0;
  _M0FP215xzy65316_2dlgtm4duel2sg.phase = _M0FP215xzy65316_2dlgtm4duel2sg.cursor === _M0FP215xzy65316_2dlgtm4duel2sg.turns ? 4 : 1;
  return 0;
}
function _M0FP215xzy65316_2dlgtm4duel11song__score(i) {
  return i < 0 || i >= _M0FP215xzy65316_2dlgtm4duel2sg.players ? -1 : _M0MPC15array5Array2atGiE(_M0FP215xzy65316_2dlgtm4duel2sg.score, i);
}
function _M0FP215xzy65316_2dlgtm4duel10song__hits(i) {
  return i < 0 || i >= _M0FP215xzy65316_2dlgtm4duel2sg.players ? -1 : _M0MPC15array5Array2atGiE(_M0FP215xzy65316_2dlgtm4duel2sg.hits, i);
}
function _M0FP215xzy65316_2dlgtm4duel10song__done(i) {
  return i < 0 || i >= _M0FP215xzy65316_2dlgtm4duel2sg.players ? -1 : _M0MPC15array5Array2atGiE(_M0FP215xzy65316_2dlgtm4duel2sg.done, i);
}
function _M0FP215xzy65316_2dlgtm4duel12song__winner() {
  if (_M0FP215xzy65316_2dlgtm4duel2sg.phase !== 4) {
    return -2;
  }
  if (_M0FP215xzy65316_2dlgtm4duel2sg.players === 1) {
    return 0;
  }
  return _M0MPC15array5Array2atGiE(_M0FP215xzy65316_2dlgtm4duel2sg.hits, 0) > _M0MPC15array5Array2atGiE(_M0FP215xzy65316_2dlgtm4duel2sg.hits, 1) ? 0 : _M0MPC15array5Array2atGiE(_M0FP215xzy65316_2dlgtm4duel2sg.hits, 1) > _M0MPC15array5Array2atGiE(_M0FP215xzy65316_2dlgtm4duel2sg.hits, 0) ? 1 : -1;
}
function _M0FP215xzy65316_2dlgtm4duel10bank__size() {
  return _M0MPC15array5Array6lengthGRP215xzy65316_2dlgtm4duel8QuestionE(_M0FP215xzy65316_2dlgtm4duel4bank);
}
function _M0FP215xzy65316_2dlgtm4duel12start__match(players, rounds, category, ms, seed) {
  if (players < 1 || (players > 2 || (rounds < 1 || (rounds > 10 || (category < -1 || (category > 2 || (ms < 5000 || ms > 60000))))))) {
    return -1;
  }
  const pool = new _M0TPB5ArrayGiE([], 0);
  let _tmp = 0;
  while (true) {
    const i = _tmp;
    if (i < _M0MPC15array5Array6lengthGRP215xzy65316_2dlgtm4duel8QuestionE(_M0FP215xzy65316_2dlgtm4duel4bank)) {
      if (category === -1 || category === _M0MPC15array5Array2atGRP215xzy65316_2dlgtm4duel8QuestionE(_M0FP215xzy65316_2dlgtm4duel4bank, i).cat) {
        _M0MPC15array5Array4pushGiE(pool, i);
      }
      _tmp = i + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  if ((Math.imul(players, rounds) | 0) > _M0MPC15array5Array6lengthGiE(pool)) {
    return -1;
  }
  if (65521 === 0) {
    $panic();
  }
  const _tmp$2 = (seed % 65521 | 0) + 65521 | 0;
  if (65521 === 0) {
    $panic();
  }
  const r = new _M0TPB8MutLocalGiE(_tmp$2 % 65521 | 0);
  let _tmp$3 = _M0MPC15array5Array6lengthGiE(pool) - 1 | 0;
  while (true) {
    const i = _tmp$3;
    if (i > 0) {
      r.val = _M0FP215xzy65316_2dlgtm4duel10rand__step(r.val);
      const _tmp$4 = r.val;
      const _tmp$5 = i + 1 | 0;
      if (_tmp$5 === 0) {
        $panic();
      }
      const j = _tmp$4 % _tmp$5 | 0;
      const temp = _M0MPC15array5Array2atGiE(pool, i);
      _M0MPC15array5Array3setGiE(pool, i, _M0MPC15array5Array2atGiE(pool, j));
      _M0MPC15array5Array3setGiE(pool, j, temp);
      _tmp$3 = i - 1 | 0;
      continue;
    } else {
      break;
    }
  }
  const order = new _M0TPB5ArrayGiE([], 0);
  const shifts = new _M0TPB5ArrayGiE([], 0);
  let _tmp$4 = 0;
  while (true) {
    const i = _tmp$4;
    if (i < (Math.imul(rounds, players) | 0)) {
      _M0MPC15array5Array4pushGiE(order, _M0MPC15array5Array2atGiE(pool, i));
      r.val = _M0FP215xzy65316_2dlgtm4duel10rand__step(r.val);
      const _tmp$5 = r.val;
      if (4 === 0) {
        $panic();
      }
      _M0MPC15array5Array4pushGiE(shifts, _tmp$5 % 4 | 0);
      _tmp$4 = i + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  _M0FP215xzy65316_2dlgtm4duel4game.players = players;
  _M0FP215xzy65316_2dlgtm4duel4game.turns = Math.imul(rounds, players) | 0;
  _M0FP215xzy65316_2dlgtm4duel4game.cursor = 0;
  _M0FP215xzy65316_2dlgtm4duel4game.ms = ms;
  _M0FP215xzy65316_2dlgtm4duel4game.order = order;
  _M0FP215xzy65316_2dlgtm4duel4game.shifts = shifts;
  _M0FP215xzy65316_2dlgtm4duel4game.scores = new _M0TPB5ArrayGiE([0, 0], 2);
  _M0FP215xzy65316_2dlgtm4duel4game.corrects = new _M0TPB5ArrayGiE([0, 0], 2);
  _M0FP215xzy65316_2dlgtm4duel4game.done = new _M0TPB5ArrayGiE([0, 0], 2);
  _M0FP215xzy65316_2dlgtm4duel4game.last_points = 0;
  _M0FP215xzy65316_2dlgtm4duel4game.phase = 1;
  return 0;
}
function _M0FP215xzy65316_2dlgtm4duel5phase() {
  return _M0FP215xzy65316_2dlgtm4duel4game.phase;
}
function _M0FP215xzy65316_2dlgtm4duel15current__player() {
  const _tmp = _M0FP215xzy65316_2dlgtm4duel4game.cursor;
  const _tmp$2 = _M0FP215xzy65316_2dlgtm4duel4game.players;
  if (_tmp$2 === 0) {
    $panic();
  }
  return _tmp % _tmp$2 | 0;
}
function _M0FP215xzy65316_2dlgtm4duel14current__round() {
  const _tmp = _M0FP215xzy65316_2dlgtm4duel4game.cursor;
  const _tmp$2 = _M0FP215xzy65316_2dlgtm4duel4game.players;
  if (_tmp$2 === 0) {
    $panic();
  }
  return (_tmp / _tmp$2 | 0) + 1 | 0;
}
function _M0FP215xzy65316_2dlgtm4duel12total__turns() {
  return _M0FP215xzy65316_2dlgtm4duel4game.turns;
}
function _M0FP215xzy65316_2dlgtm4duel13player__count() {
  return _M0FP215xzy65316_2dlgtm4duel4game.players;
}
function _M0FP215xzy65316_2dlgtm4duel12duration__ms() {
  return _M0FP215xzy65316_2dlgtm4duel4game.ms;
}
function _M0FP215xzy65316_2dlgtm4duel12question__id() {
  return _M0FP215xzy65316_2dlgtm4duel4game.cursor >= _M0FP215xzy65316_2dlgtm4duel4game.turns ? -1 : _M0MPC15array5Array2atGiE(_M0FP215xzy65316_2dlgtm4duel4game.order, _M0FP215xzy65316_2dlgtm4duel4game.cursor);
}
function _M0FP215xzy65316_2dlgtm4duel8question() {
  const q = _M0FP215xzy65316_2dlgtm4duel12question__id();
  return q < 0 ? _M0MPC15array5Array2atGRP215xzy65316_2dlgtm4duel8QuestionE(_M0FP215xzy65316_2dlgtm4duel4bank, 0) : _M0MPC15array5Array2atGRP215xzy65316_2dlgtm4duel8QuestionE(_M0FP215xzy65316_2dlgtm4duel4bank, q);
}
function _M0FP215xzy65316_2dlgtm4duel14question__text() {
  return _M0FP215xzy65316_2dlgtm4duel4game.phase === 2 || _M0FP215xzy65316_2dlgtm4duel4game.phase === 3 ? _M0FP215xzy65316_2dlgtm4duel8question().prompt : "";
}
function _M0FP215xzy65316_2dlgtm4duel18question__category() {
  return _M0FP215xzy65316_2dlgtm4duel4game.phase === 2 || _M0FP215xzy65316_2dlgtm4duel4game.phase === 3 ? _M0FP215xzy65316_2dlgtm4duel8question().cat : -1;
}
function _M0FP215xzy65316_2dlgtm4duel12choice__text(index) {
  if (_M0FP215xzy65316_2dlgtm4duel4game.phase !== 2 && _M0FP215xzy65316_2dlgtm4duel4game.phase !== 3 || (index < 0 || index > 3)) {
    return "";
  }
  const _tmp = _M0FP215xzy65316_2dlgtm4duel8question().choices;
  const _tmp$2 = index + _M0MPC15array5Array2atGiE(_M0FP215xzy65316_2dlgtm4duel4game.shifts, _M0FP215xzy65316_2dlgtm4duel4game.cursor) | 0;
  if (4 === 0) {
    $panic();
  }
  return _M0MPC15array5Array2atGRP215xzy65316_2dlgtm4duel8QuestionE(_tmp, _tmp$2 % 4 | 0);
}
function _M0FP215xzy65316_2dlgtm4duel13answer__index() {
  const _tmp = (_M0FP215xzy65316_2dlgtm4duel8question().correct - _M0MPC15array5Array2atGiE(_M0FP215xzy65316_2dlgtm4duel4game.shifts, _M0FP215xzy65316_2dlgtm4duel4game.cursor) | 0) + 4 | 0;
  if (4 === 0) {
    $panic();
  }
  return _tmp % 4 | 0;
}
function _M0FP215xzy65316_2dlgtm4duel15correct__choice() {
  return _M0FP215xzy65316_2dlgtm4duel4game.phase === 3 ? _M0FP215xzy65316_2dlgtm4duel13answer__index() : -1;
}
function _M0FP215xzy65316_2dlgtm4duel11explanation() {
  return _M0FP215xzy65316_2dlgtm4duel4game.phase === 3 ? _M0FP215xzy65316_2dlgtm4duel8question().explain : "";
}
function _M0FP215xzy65316_2dlgtm4duel5ready(player) {
  if (_M0FP215xzy65316_2dlgtm4duel4game.phase !== 1 || player !== _M0FP215xzy65316_2dlgtm4duel15current__player()) {
    return -1;
  }
  _M0FP215xzy65316_2dlgtm4duel4game.phase = 2;
  return 0;
}
function _M0FP215xzy65316_2dlgtm4duel6submit(player, choice, elapsed) {
  if (_M0FP215xzy65316_2dlgtm4duel4game.phase !== 2 || (player !== _M0FP215xzy65316_2dlgtm4duel15current__player() || (choice < -1 || (choice > 3 || elapsed < 0)))) {
    return -1;
  }
  const hit = elapsed < _M0FP215xzy65316_2dlgtm4duel4game.ms && (choice >= 0 && choice === _M0FP215xzy65316_2dlgtm4duel13answer__index());
  const points = hit ? 100 : 0;
  if (hit) {
    _M0MPC15array5Array3setGiE(_M0FP215xzy65316_2dlgtm4duel4game.corrects, player, _M0MPC15array5Array2atGiE(_M0FP215xzy65316_2dlgtm4duel4game.corrects, player) + 1 | 0);
  }
  _M0MPC15array5Array3setGiE(_M0FP215xzy65316_2dlgtm4duel4game.scores, player, _M0MPC15array5Array2atGiE(_M0FP215xzy65316_2dlgtm4duel4game.scores, player) + points | 0);
  _M0MPC15array5Array3setGiE(_M0FP215xzy65316_2dlgtm4duel4game.done, player, _M0MPC15array5Array2atGiE(_M0FP215xzy65316_2dlgtm4duel4game.done, player) + 1 | 0);
  _M0FP215xzy65316_2dlgtm4duel4game.last_points = points;
  _M0FP215xzy65316_2dlgtm4duel4game.phase = 3;
  return points;
}
function _M0FP215xzy65316_2dlgtm4duel7advance() {
  if (_M0FP215xzy65316_2dlgtm4duel4game.phase !== 3) {
    return -1;
  }
  _M0FP215xzy65316_2dlgtm4duel4game.cursor = _M0FP215xzy65316_2dlgtm4duel4game.cursor + 1 | 0;
  _M0FP215xzy65316_2dlgtm4duel4game.phase = _M0FP215xzy65316_2dlgtm4duel4game.cursor === _M0FP215xzy65316_2dlgtm4duel4game.turns ? 4 : 1;
  return 0;
}
function _M0FP215xzy65316_2dlgtm4duel5score(player) {
  return player < 0 || player >= _M0FP215xzy65316_2dlgtm4duel4game.players ? -1 : _M0MPC15array5Array2atGiE(_M0FP215xzy65316_2dlgtm4duel4game.scores, player);
}
function _M0FP215xzy65316_2dlgtm4duel14correct__count(player) {
  return player < 0 || player >= _M0FP215xzy65316_2dlgtm4duel4game.players ? -1 : _M0MPC15array5Array2atGiE(_M0FP215xzy65316_2dlgtm4duel4game.corrects, player);
}
function _M0FP215xzy65316_2dlgtm4duel11done__count(player) {
  return player < 0 || player >= _M0FP215xzy65316_2dlgtm4duel4game.players ? -1 : _M0MPC15array5Array2atGiE(_M0FP215xzy65316_2dlgtm4duel4game.done, player);
}
function _M0FP215xzy65316_2dlgtm4duel12last__points() {
  return _M0FP215xzy65316_2dlgtm4duel4game.last_points;
}
function _M0FP215xzy65316_2dlgtm4duel6winner() {
  if (_M0FP215xzy65316_2dlgtm4duel4game.phase !== 4) {
    return -2;
  }
  if (_M0FP215xzy65316_2dlgtm4duel4game.players === 1) {
    return 0;
  }
  return _M0MPC15array5Array2atGiE(_M0FP215xzy65316_2dlgtm4duel4game.corrects, 0) > _M0MPC15array5Array2atGiE(_M0FP215xzy65316_2dlgtm4duel4game.corrects, 1) ? 0 : _M0MPC15array5Array2atGiE(_M0FP215xzy65316_2dlgtm4duel4game.corrects, 1) > _M0MPC15array5Array2atGiE(_M0FP215xzy65316_2dlgtm4duel4game.corrects, 0) ? 1 : -1;
}
export { _M0FP215xzy65316_2dlgtm4duel21song__category__count as song_category_count, _M0FP215xzy65316_2dlgtm4duel18song__category__at as song_category_at, _M0FP215xzy65316_2dlgtm4duel19song__add__category as song_add_category, _M0FP215xzy65316_2dlgtm4duel22song__rename__category as song_rename_category, _M0FP215xzy65316_2dlgtm4duel22song__remove__category as song_remove_category, _M0FP215xzy65316_2dlgtm4duel16song__add__track as song_add_track, _M0FP215xzy65316_2dlgtm4duel17song__edit__track as song_edit_track, _M0FP215xzy65316_2dlgtm4duel19song__remove__track as song_remove_track, _M0FP215xzy65316_2dlgtm4duel18song__track__count as song_track_count, _M0FP215xzy65316_2dlgtm4duel12song__id__at as song_id_at, _M0FP215xzy65316_2dlgtm4duel11song__title as song_title, _M0FP215xzy65316_2dlgtm4duel12song__artist as song_artist, _M0FP215xzy65316_2dlgtm4duel11song__genre as song_genre, _M0FP215xzy65316_2dlgtm4duel14song__category as song_category, _M0FP215xzy65316_2dlgtm4duel17song__pool__count as song_pool_count, _M0FP215xzy65316_2dlgtm4duel11song__start as song_start, _M0FP215xzy65316_2dlgtm4duel12song__cancel as song_cancel, _M0FP215xzy65316_2dlgtm4duel11song__phase as song_phase, _M0FP215xzy65316_2dlgtm4duel18song__set__starter as song_set_starter, _M0FP215xzy65316_2dlgtm4duel21song__current__player as song_current_player, _M0FP215xzy65316_2dlgtm4duel11song__round as song_round, _M0FP215xzy65316_2dlgtm4duel11song__turns as song_turns, _M0FP215xzy65316_2dlgtm4duel13song__players as song_players, _M0FP215xzy65316_2dlgtm4duel14song__clip__ms as song_clip_ms, _M0FP215xzy65316_2dlgtm4duel15song__limit__ms as song_limit_ms, _M0FP215xzy65316_2dlgtm4duel17song__current__id as song_current_id, _M0FP215xzy65316_2dlgtm4duel19song__option__count as song_option_count, _M0FP215xzy65316_2dlgtm4duel19song__option__title as song_option_title, _M0FP215xzy65316_2dlgtm4duel12song__reveal as song_reveal, _M0FP215xzy65316_2dlgtm4duel11song__ready as song_ready, _M0FP215xzy65316_2dlgtm4duel12song__submit as song_submit, _M0FP215xzy65316_2dlgtm4duel13song__advance as song_advance, _M0FP215xzy65316_2dlgtm4duel11song__score as song_score, _M0FP215xzy65316_2dlgtm4duel10song__hits as song_hits, _M0FP215xzy65316_2dlgtm4duel10song__done as song_done, _M0FP215xzy65316_2dlgtm4duel12song__winner as song_winner, _M0FP215xzy65316_2dlgtm4duel10bank__size as bank_size, _M0FP215xzy65316_2dlgtm4duel12start__match as start_match, _M0FP215xzy65316_2dlgtm4duel5phase as phase, _M0FP215xzy65316_2dlgtm4duel15current__player as current_player, _M0FP215xzy65316_2dlgtm4duel14current__round as current_round, _M0FP215xzy65316_2dlgtm4duel12total__turns as total_turns, _M0FP215xzy65316_2dlgtm4duel13player__count as player_count, _M0FP215xzy65316_2dlgtm4duel12duration__ms as duration_ms, _M0FP215xzy65316_2dlgtm4duel12question__id as question_id, _M0FP215xzy65316_2dlgtm4duel14question__text as question_text, _M0FP215xzy65316_2dlgtm4duel18question__category as question_category, _M0FP215xzy65316_2dlgtm4duel12choice__text as choice_text, _M0FP215xzy65316_2dlgtm4duel15correct__choice as correct_choice, _M0FP215xzy65316_2dlgtm4duel11explanation as explanation, _M0FP215xzy65316_2dlgtm4duel5ready as ready, _M0FP215xzy65316_2dlgtm4duel6submit as submit, _M0FP215xzy65316_2dlgtm4duel7advance as advance, _M0FP215xzy65316_2dlgtm4duel5score as score, _M0FP215xzy65316_2dlgtm4duel14correct__count as correct_count, _M0FP215xzy65316_2dlgtm4duel11done__count as done_count, _M0FP215xzy65316_2dlgtm4duel12last__points as last_points, _M0FP215xzy65316_2dlgtm4duel6winner as winner }
//# sourceMappingURL=duel.js.map
