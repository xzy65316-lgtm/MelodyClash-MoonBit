// MoonBit owns the game state and scoring; browser is a rendering adapter.
// phase: 0 setup, 1 handoff, 2 answering, 3 revealed, 4 settled.
struct Match {
  mut phase : Int
  mut players : Int
  mut turns : Int
  mut cursor : Int
  mut ms : Int
  mut order : Array[Int]
  mut shifts : Array[Int]
  mut scores : Array[Int]
  mut corrects : Array[Int]
  mut done : Array[Int]
  mut last_points : Int
}

let game : Match = {
  phase: 0, players: 2, turns: 0, cursor: 0, ms: 15000,
  order: [], shifts: [], scores: [0, 0], corrects: [0, 0],
  done: [0, 0], last_points: 0,
}

fn rand_step(seed : Int) -> Int {
  (seed * 25173 + 13849) % 65521
}

pub fn bank_size() -> Int { bank.length() }

pub fn start_match(players : Int, rounds : Int, category : Int, ms : Int, seed : Int) -> Int {
  if players < 1 || players > 2 || rounds < 1 || rounds > 10 ||
     category < -1 || category > 2 || ms < 5000 || ms > 60000 {
    return -1
  }
  let pool : Array[Int] = []
  for i = 0; i < bank.length(); i = i + 1 {
    if category == -1 || category == bank[i].cat { pool.push(i) }
  }
  if players * rounds > pool.length() { return -1 }
  let mut r = ((seed % 65521) + 65521) % 65521
  // Fisher-Yates: draw without replacement.
  for i = pool.length() - 1; i > 0; i = i - 1 {
    r = rand_step(r)
    let j = r % (i + 1)
    let temp = pool[i]
    pool[i] = pool[j]
    pool[j] = temp
  }
  let order : Array[Int] = []
  let shifts : Array[Int] = []
  for i = 0; i < rounds * players; i = i + 1 {
    order.push(pool[i])
    r = rand_step(r)
    shifts.push(r % 4)
  }
  game.players = players
  game.turns = rounds * players
  game.cursor = 0
  game.ms = ms
  game.order = order
  game.shifts = shifts
  game.scores = [0, 0]
  game.corrects = [0, 0]
  game.done = [0, 0]
  game.last_points = 0
  game.phase = 1
  0
}

pub fn phase() -> Int { game.phase }
pub fn current_player() -> Int { game.cursor % game.players }
pub fn current_round() -> Int { game.cursor / game.players + 1 }
pub fn total_turns() -> Int { game.turns }
pub fn player_count() -> Int { game.players }
pub fn duration_ms() -> Int { game.ms }

pub fn question_id() -> Int {
  if game.cursor >= game.turns { -1 } else { game.order[game.cursor] }
}
fn question() -> Question {
  let q = question_id()
  if q < 0 { bank[0] } else { bank[q] }
}
pub fn question_text() -> String { if game.phase == 2 || game.phase == 3 { question().prompt } else { "" } }
pub fn question_category() -> Int { if game.phase == 2 || game.phase == 3 { question().cat } else { -1 } }
pub fn choice_text(index : Int) -> String {
  if (game.phase != 2 && game.phase != 3) || index < 0 || index > 3 { return "" }
  question().choices[(index + game.shifts[game.cursor]) % 4]
}
fn answer_index() -> Int {
  (question().correct - game.shifts[game.cursor] + 4) % 4
}
pub fn correct_choice() -> Int {
  if game.phase == 3 { answer_index() } else { -1 }
}
pub fn explanation() -> String {
  if game.phase == 3 { question().explain } else { "" }
}
pub fn ready(player : Int) -> Int {
  if game.phase != 1 || player != current_player() { return -1 }
  game.phase = 2
  0
}

// elapsed ms comes from the host monotonic clock. Negative timestamps, wrong
// players, duplicate submissions and out-of-range choices are rejected.
pub fn submit(player : Int, choice : Int, elapsed : Int) -> Int {
  if game.phase != 2 || player != current_player() || choice < -1 || choice > 3 || elapsed < 0 {
    return -1
  }
  let hit = elapsed < game.ms && choice >= 0 && choice == answer_index()
  let points = if hit { 100 } else { 0 }
  if hit { game.corrects[player] = game.corrects[player] + 1 }
  game.scores[player] = game.scores[player] + points
  game.done[player] = game.done[player] + 1
  game.last_points = points
  game.phase = 3
  points
}

pub fn advance() -> Int {
  if game.phase != 3 { return -1 }
  game.cursor = game.cursor + 1
  game.phase = if game.cursor == game.turns { 4 } else { 1 }
  0
}
pub fn score(player : Int) -> Int { if player < 0 || player >= game.players { -1 } else { game.scores[player] } }
pub fn correct_count(player : Int) -> Int { if player < 0 || player >= game.players { -1 } else { game.corrects[player] } }
pub fn done_count(player : Int) -> Int { if player < 0 || player >= game.players { -1 } else { game.done[player] } }
pub fn last_points() -> Int { game.last_points }

// Return -2 before settlement, -1 for a tie, otherwise the winner's index.
pub fn winner() -> Int {
  if game.phase != 4 { return -2 }
  if game.players == 1 { return 0 }
  if game.corrects[0] > game.corrects[1] { 0 }
  else if game.corrects[1] > game.corrects[0] { 1 }
  else { -1 }
}

// Inline tests use private answer_index to simulate a known-correct answer.
test "bank and category validation" {
  assert_eq(bank_size(), 48)
  assert_eq(start_match(3, 2, -1, 15000, 42), -1)
  assert_eq(start_match(2, 10, 1, 15000, 42), -1)
  assert_eq(start_match(2, 8, 1, 15000, 42), 0)
}

test "friend battle fairness, unique questions, turn and duplicate lock" {
  assert_eq(start_match(2, 8, -1, 10000, 42), 0)
  let seen : Array[Int] = []
  for i = 0; i < 16; i = i + 1 {
    let p = i % 2
    assert_eq(phase(), 1)
    assert_eq(current_player(), p)
    assert_eq(question_text(), "")
    let q = question_id()
    for j = 0; j < seen.length(); j = j + 1 { assert_eq(seen[j] == q, false) }
    seen.push(q)
    assert_eq(ready(1-p), -1)
    assert_eq(ready(p), 0)
    assert_eq(correct_choice(), -1)
    let ans = answer_index()
    let actual = if p == 0 { ans } else { (ans + 1) % 4 }
    assert_eq(submit(p, actual, 2000), if p == 0 { 100 } else { 0 })
    assert_eq(submit(p, actual, 0), -1)
    assert_eq(correct_choice(), ans)
    assert_eq(advance(), 0)
  }
  assert_eq(winner(), 0)
  assert_eq(score(0), 800)
  assert_eq(score(1), 0)
  assert_eq(done_count(0), 8)
  assert_eq(done_count(1), 8)
  assert_eq(correct_count(0), 8)
}

test "timeout, invalid elapsed, equal result" {
  assert_eq(start_match(2, 1, -1, 5000, 7), 0)
  assert_eq(ready(0), 0)
  assert_eq(submit(0, answer_index(), -1), -1)
  assert_eq(submit(0, answer_index(), 5000), 0)
  assert_eq(advance(), 0)
  assert_eq(ready(1), 0)
  assert_eq(submit(1, -1, 5000), 0)
  assert_eq(advance(), 0)
  assert_eq(winner(), -1)
}

test "single player, reset, max score" {
  assert_eq(start_match(1, 1, 0, 10000, -100), 0)
  assert_eq(ready(0), 0)
  assert_eq(submit(0, answer_index(), 0), 100)
  assert_eq(advance(), 0)
  assert_eq(winner(), 0)
  assert_eq(start_match(1, 1, 2, 10000, 10), 0)
  assert_eq(score(0), 0)
  assert_eq(done_count(0), 0)
}

test "text duel counts correct answers independently of speed" {
  assert_eq(start_match(2, 5, -1, 15000, 133), 0)
  for i = 0; i < 10; i = i + 1 {
    let p = i % 2
    let round = i / 2
    assert_eq(ready(p), 0)
    let hit = if p == 0 { round < 4 } else { round < 3 }
    let ans = answer_index()
    assert_eq(submit(p, if hit { ans } else { (ans + 1) % 4 }, if p == 0 { 14999 } else { 0 }), if hit { 100 } else { 0 })
    assert_eq(advance(), 0)
  }
  assert_eq(correct_count(0), 4)
  assert_eq(correct_count(1), 3)
  assert_eq(score(0), 400)
  assert_eq(score(1), 300)
  assert_eq(winner(), 0)
  assert_eq(start_match(2, 1, -1, 15000, 7), 0)
  assert_eq(ready(0), 0)
  assert_eq(submit(0, answer_index(), 14999), 100)
  assert_eq(advance(), 0)
  assert_eq(ready(1), 0)
  assert_eq(submit(1, answer_index(), 0), 100)
  assert_eq(advance(), 0)
  assert_eq(winner(), -1)
}
