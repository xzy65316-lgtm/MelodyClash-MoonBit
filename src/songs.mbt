// Metadata only: all audio bytes remain in the browser's local File/Blob.
// No audio or copyrighted song corpus is included.
priv struct Track {
  id : Int
  title : String
  artist : String
  genre : String
  mut category : String
}
priv struct Catalog {
  mut next_id : Int
  mut tracks : Array[Track]
  mut categories : Array[String]
}
let catalog : Catalog = { next_id: 1, tracks: [], categories: ["未分类"] }

fn find_track(id : Int) -> Int {
  for i = 0; i < catalog.tracks.length(); i = i + 1 {
    if catalog.tracks[i].id == id { return i }
  }
  -1
}
fn find_category(name : String) -> Int {
  for i = 0; i < catalog.categories.length(); i = i + 1 {
    if catalog.categories[i] == name { return i }
  }
  -1
}
pub fn song_category_count() -> Int { catalog.categories.length() }
pub fn song_category_at(i : Int) -> String {
  if i < 0 || i >= catalog.categories.length() { "" } else { catalog.categories[i] }
}
pub fn song_add_category(name : String) -> Int {
  let name = tidy(name)
  if sg.phase > 0 && sg.phase < 4 { return -3 }
  if !valid_label(name, 50) || find_category(name) >= 0 || catalog.categories.length() >= 50 { return -1 }
  catalog.categories.push(name)
  0
}
pub fn song_rename_category(old : String, name : String) -> Int {
  let name = tidy(name)
  if sg.phase > 0 && sg.phase < 4 { return -3 }
  let i = find_category(old)
  if i <= 0 || !valid_label(name, 50) || find_category(name) >= 0 { return -1 }
  catalog.categories[i] = name
  for j = 0; j < catalog.tracks.length(); j = j + 1 {
    if catalog.tracks[j].category == old { catalog.tracks[j].category = name }
  }
  0
}
pub fn song_remove_category(name : String) -> Int {
  if sg.phase > 0 && sg.phase < 4 { return -3 }
  let i = find_category(name)
  if i <= 0 { return -1 }
  let next : Array[String] = []
  for j = 0; j < catalog.categories.length(); j = j + 1 {
    if j != i { next.push(catalog.categories[j]) }
  }
  catalog.categories = next
  for j = 0; j < catalog.tracks.length(); j = j + 1 {
    if catalog.tracks[j].category == name { catalog.tracks[j].category = "未分类" }
  }
  0
}
fn tidy(s : String) -> String { s.trim_space().to_string() }
fn title_key(s : String) -> String { tidy(s).to_lower() }
fn valid_label(s : String, max : Int) -> Bool { s != "" && s.length() <= max }
fn title_available(title : String, ignore : Int) -> Bool {
  for i = 0; i < catalog.tracks.length(); i = i + 1 {
    let t = catalog.tracks[i]
    if t.id != ignore && title_key(t.title) == title_key(title) { return false }
  }
  true
}
fn valid_metadata(title : String, artist : String, genre : String, category : String, ignore : Int) -> Bool {
  valid_label(title, 80) && valid_label(artist, 80) && valid_label(genre, 50) && find_category(category) >= 0 && title_available(title, ignore)
}
pub fn song_add_track(title : String, artist : String, genre : String, category : String) -> Int {
  let title = tidy(title)
  let artist = tidy(artist)
  let genre = tidy(genre)
  let category = tidy(category)
  if sg.phase > 0 && sg.phase < 4 { return -3 }
  if catalog.tracks.length() >= 200 || !valid_metadata(title, artist, genre, category, -1) { return -1 }
  let id = catalog.next_id
  catalog.next_id = id + 1
  catalog.tracks.push({id, title, artist, genre, category})
  id
}
pub fn song_edit_track(id : Int, title : String, artist : String, genre : String, category : String) -> Int {
  let title = tidy(title)
  let artist = tidy(artist)
  let genre = tidy(genre)
  let category = tidy(category)
  if sg.phase > 0 && sg.phase < 4 { return -3 }
  let i = find_track(id)
  if i < 0 || !valid_metadata(title, artist, genre, category, id) { return -1 }
  catalog.tracks[i] = {id, title, artist, genre, category}
  0
}
pub fn song_remove_track(id : Int) -> Int {
  if sg.phase > 0 && sg.phase < 4 { return -3 }
  if find_track(id) < 0 { return -1 }
  let next : Array[Track] = []
  for i = 0; i < catalog.tracks.length(); i = i + 1 {
    if catalog.tracks[i].id != id { next.push(catalog.tracks[i]) }
  }
  catalog.tracks = next
  0
}
pub fn song_track_count() -> Int { catalog.tracks.length() }
pub fn song_id_at(i : Int) -> Int { if i < 0 || i >= catalog.tracks.length() { -1 } else { catalog.tracks[i].id } }
pub fn song_title(id : Int) -> String { let i = find_track(id); if i < 0 { "" } else { catalog.tracks[i].title } }
pub fn song_artist(id : Int) -> String { let i = find_track(id); if i < 0 { "" } else { catalog.tracks[i].artist } }
pub fn song_genre(id : Int) -> String { let i = find_track(id); if i < 0 { "" } else { catalog.tracks[i].genre } }
pub fn song_category(id : Int) -> String { let i = find_track(id); if i < 0 { "" } else { catalog.tracks[i].category } }

fn matching(artist : String, genre : String, category : String) -> Array[Int] {
  let result : Array[Int] = []
  for i = 0; i < catalog.tracks.length(); i = i + 1 {
    let t = catalog.tracks[i]
    if (artist == "" || artist == t.artist) && (genre == "" || genre == t.genre) &&
       (category == "" || category == t.category) { result.push(t.id) }
  }
  result
}
pub fn song_pool_count(artist : String, genre : String, category : String) -> Int { matching(artist, genre, category).length() }

// 0 setup, 1 handoff, 2 playing/answering, 3 reveal, 4 settlement.
priv struct CustomGame {
  mut phase : Int
  mut players : Int
  mut starter : Int
  mut turns : Int
  mut cursor : Int
  mut level : Int
  mut clip_ms : Int
  mut limit_ms : Int
  mut order : Array[Int]
  mut opts : Array[Array[Int]]
  mut score : Array[Int]
  mut hits : Array[Int]
  mut done : Array[Int]
  mut last : Int
}
let sg : CustomGame = {phase:0, players:2, starter:0, turns:0, cursor:0, level:0, clip_ms:12000,
  limit_ms:20000, order:[], opts:[], score:[0,0], hits:[0,0], done:[0,0], last:0}

fn shuffle_ids(input : Array[Int], seed : Int) -> Array[Int] {
  let copy : Array[Int] = []
  for i = 0; i < input.length(); i = i + 1 { copy.push(input[i]) }
  let mut r = ((seed % 65521) + 65521) % 65521
  for i = copy.length() - 1; i > 0; i = i - 1 {
    r = rand_step(r); let j = r % (i + 1)
    let temp = copy[i]; copy[i] = copy[j]; copy[j] = temp
  }
  copy
}
pub fn song_start(players : Int, rounds : Int, level : Int, artist : String, genre : String, category : String, seed : Int) -> Int {
  if players < 1 || players > 2 || rounds < 1 || rounds > 8 || level < 0 || level > 2 { return -1 }
  let pool = matching(artist, genre, category)
  let count = if level == 0 { 3 } else { 4 }
  let n = players * rounds
  if pool.length() < count || pool.length() < n { return -2 }
  let order = shuffle_ids(pool, seed)
  let selected : Array[Int] = []
  let options : Array[Array[Int]] = []
  let mut r = ((seed % 65521) + 65521) % 65521
  for i = 0; i < n; i = i + 1 {
    let correct = order[i]
    selected.push(correct)
    let others : Array[Int] = []
    for j = 0; j < pool.length(); j = j + 1 {
      if pool[j] != correct { others.push(pool[j]) }
    }
    r = rand_step(r)
    let shuffled = shuffle_ids(others, r)
    let candidate : Array[Int] = [correct]
    for j = 0; j < count - 1; j = j + 1 { candidate.push(shuffled[j]) }
    r = rand_step(r)
    options.push(shuffle_ids(candidate, r))
  }
  sg.phase = 1; sg.players = players; sg.starter = 0; sg.turns = n; sg.cursor = 0; sg.level = level
  sg.clip_ms = if level == 0 {12000} else if level == 1 {7000} else {3000}
  sg.limit_ms = if level == 0 {20000} else if level == 1 {15000} else {10000}
  sg.order = selected; sg.opts = options; sg.score = [0,0]; sg.hits = [0,0]
  sg.done = [0,0]; sg.last = 0
  0
}
pub fn song_cancel() -> Unit {
  sg.phase = 0
  sg.turns = 0
  sg.cursor = 0
  sg.order = []
  sg.opts = []
}
pub fn song_phase() -> Int { sg.phase }
pub fn song_set_starter(player : Int) -> Int {
  if sg.phase != 1 || sg.cursor != 0 || player < 0 || player >= sg.players {return -1}
  sg.starter = player
  0
}
pub fn song_current_player() -> Int { (sg.cursor + sg.starter) % sg.players }
pub fn song_round() -> Int { sg.cursor / sg.players + 1 }
pub fn song_turns() -> Int { sg.turns }
pub fn song_players() -> Int { sg.players }
pub fn song_clip_ms() -> Int { sg.clip_ms }
pub fn song_limit_ms() -> Int { sg.limit_ms }
pub fn song_current_id() -> Int { if sg.cursor < sg.turns { sg.order[sg.cursor] } else { -1 } }
pub fn song_option_count() -> Int { if sg.cursor < sg.turns { sg.opts[sg.cursor].length() } else {0} }
pub fn song_option_title(i : Int) -> String {
  if (sg.phase != 2 && sg.phase != 3) || i < 0 || i >= song_option_count() { return "" }
  song_title(sg.opts[sg.cursor][i])
}
fn song_answer_index() -> Int {
  for i=0; i<song_option_count(); i=i+1 {
    if sg.opts[sg.cursor][i] == song_current_id() { return i }
  }
  -1
}
pub fn song_reveal() -> Int { if sg.phase == 3 {song_answer_index()} else {-1} }
pub fn song_ready(player : Int) -> Int {
  if sg.phase != 1 || player != song_current_player() { return -1 }
  sg.phase=2; 0
}
pub fn song_submit(player : Int, choice : Int, elapsed : Int) -> Int {
  if sg.phase != 2 || player != song_current_player() || choice < -1 || choice >= song_option_count() || elapsed < 0 {return -1}
  let hit = choice >= 0 && elapsed < sg.limit_ms && choice == song_answer_index()
  let points = if hit {100} else {0}
  if hit {sg.hits[player]=sg.hits[player]+1}
  sg.score[player]=sg.score[player]+points; sg.done[player]=sg.done[player]+1
  sg.last=points; sg.phase=3
  points
}
pub fn song_advance() -> Int {
  if sg.phase != 3 {return -1}
  sg.cursor=sg.cursor+1
  sg.phase=if sg.cursor == sg.turns {4} else {1}
  0
}
pub fn song_score(i : Int) -> Int {if i<0 || i>=sg.players {-1} else {sg.score[i]}}
pub fn song_hits(i : Int) -> Int {if i<0 || i>=sg.players {-1} else {sg.hits[i]}}
pub fn song_done(i : Int) -> Int {if i<0 || i>=sg.players {-1} else {sg.done[i]}}
pub fn song_winner() -> Int {
  if sg.phase != 4 {return -2}
  if sg.players==1 {return 0}
  if sg.hits[0]>sg.hits[1] {0} else if sg.hits[1]>sg.hits[0] {1} else {-1}
}

fn mock_catalog() -> Unit {
  song_cancel()
  catalog.tracks=[]; catalog.categories=["未分类"];catalog.next_id=1
  ignore(song_add_category("专场"))
  for i=0;i<6;i=i+1 {
    ignore(song_add_track("原创测试曲目\{i}", if i<4 {"测试艺人A"} else {"测试艺人B"}, "测试曲风", "专场"))
  }
}
test "manual catalog CRUD, title uniqueness, category migration" {
  mock_catalog()
  assert_eq(song_track_count(),6)
  assert_eq(song_add_track("原创测试曲目0","其他","测试","专场"),-1)
  assert_eq(song_rename_category("专场","新类目"),0)
  assert_eq(song_category(1),"新类目")
  assert_eq(song_edit_track(1,"改名","测试艺人B","新曲风","新类目"),0)
  assert_eq(song_pool_count("测试艺人B","新曲风","新类目"),1)
  assert_eq(song_remove_category("新类目"),0)
  assert_eq(song_category(1),"未分类")
  assert_eq(song_remove_track(1),0);assert_eq(song_track_count(),5)
}
test "filtered friend duel, three difficulty settings, unique options, timing" {
  mock_catalog()
  assert_eq(song_start(2,3,0,"测试艺人A","","",1),-2)
  assert_eq(song_start(1,1,0,"","","",1),0)
  assert_eq(song_clip_ms(),12000); assert_eq(song_option_count(),3)
  assert_eq(song_start(1,1,1,"","","",1),0)
  assert_eq(song_clip_ms(),7000); assert_eq(song_option_count(),4)
  assert_eq(song_start(2,2,2,"测试艺人A","","专场",5),0)
  assert_eq(song_clip_ms(),3000);assert_eq(song_limit_ms(),10000)
  let seen : Array[Int]=[]
  for i=0;i<4;i=i+1 {
    let id=song_current_id()
    for j=0;j<seen.length();j=j+1 {assert_eq(id==seen[j],false)}
    seen.push(id)
    let p=i%2
    assert_eq(song_ready(1-p),-1);assert_eq(song_ready(p),0)
    let ans=song_answer_index()
    assert_eq(song_submit(p,ans,if p==0 {0}else{10000}),if p==0 {100}else{0})
    assert_eq(song_submit(p,ans,0),-1)
    assert_eq(song_reveal(),ans)
    assert_eq(song_advance(),0)
  }
  assert_eq(song_done(0),2);assert_eq(song_done(1),2)
  assert_eq(song_score(0),200);assert_eq(song_winner(),0)
}

// Speed never breaks a tie, even with different correct-answer times.
test "correct count alone decides winner and equal hits draw" {
  mock_catalog()
  assert_eq(song_start(2,1,2,"","","",7),0)
  assert_eq(song_ready(0),0);assert_eq(song_submit(0,song_answer_index(),0),100);assert_eq(song_advance(),0)
  assert_eq(song_ready(1),0);assert_eq(song_submit(1,song_answer_index(),9999),100);assert_eq(song_advance(),0)
  assert_eq(song_hits(0),1);assert_eq(song_hits(1),1);assert_eq(song_winner(),-1)
}

test "catalog locked during match and cancel restores editing" {
  mock_catalog()
  assert_eq(song_start(2, 2, 1, "", "", "", 99), 0)
  assert_eq(song_remove_track(1), -3)
  assert_eq(song_edit_track(1, "改变", "测试", "测试", "专场"), -3)
  assert_eq(song_remove_category("专场"), -3)
  song_cancel()
  assert_eq(song_phase(), 0)
  assert_eq(song_remove_track(1), 0)
  assert_eq(song_remove_category("专场"), 0)
}

test "normalize whitespace, reject case-equivalent titles and oversized metadata" {
  mock_catalog()
  assert_eq(song_add_category("  新分组  "), 0)
  assert_eq(song_add_category("新分组"), -1)
  let id = song_add_track("  Same Title  ", " Test Artist ", " Test Genre ", " 新分组 ")
  assert_eq(song_title(id), "Same Title")
  assert_eq(song_artist(id), "Test Artist")
  assert_eq(song_add_track("same title", "其他", "其他", "新分组"), -1)
  assert_eq(song_add_track("   ", "其他", "其他", "新分组"), -1)
}

test "rematch may alternate starter before any question only" {
  mock_catalog()
  assert_eq(song_start(2,2,0,"","","",33),0)
  assert_eq(song_set_starter(1),0)
  for i=0;i<4;i=i+1 {
    let p=(i+1)%2
    assert_eq(song_current_player(),p)
    assert_eq(song_ready(p),0)
    assert_eq(song_set_starter(0),-1)
    assert_eq(song_submit(p,-1,5000),0)
    assert_eq(song_advance(),0)
  }
  assert_eq(song_done(0),2);assert_eq(song_done(1),2)
  assert_eq(song_winner(),-1)
}
