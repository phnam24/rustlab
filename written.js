/* Columns: form § target stdout (fill only) § Rust snippet § answer § explanation. */
const writtenSections = [
["Ownership & slices", "Chương 4 · Tuần 1", String.raw`
output§§let s = String::from("rust");⏎let copy = s.clone();⏎let moved = s;⏎println!("{} {}", moved.len(), copy);§4 rust§Clone tạo String độc lập. Phép gán chuyển s vào moved.
fill§rust§let name = String::from("rust-lang");⏎let first: &str = ___;⏎println!("{first}");§&name[..4]§Slice mượn bốn byte ASCII đầu. name vẫn sở hữu buffer.
output§§let mut s = String::from("a");⏎let r = &s;⏎println!("{r}");⏎s.push('b');⏎println!("{s}");§a⏎ab§Lần dùng cuối của r đứng trước lần mutable borrow của push.
fill§2 3§let mut s = String::from("hi");⏎let n = s.len();⏎{ let r = ___; r.push('!'); }⏎println!("{n} {}", s.len());§&mut s§Exclusive borrow cho phép push và kết thúc trước println.
compile§§let name = String::from("Ferris");⏎let owner = name;⏎println!("{name} {owner}");§Lỗi E0382 vì name đã bị move.§String không Copy. Binding cũ mất quyền dùng sau phép gán.
fill§ab abc§let mut a = String::from("ab");⏎let b = ___;⏎a.push('c');⏎println!("{b} {a}");§a.clone()§Cần bản sao sở hữu độc lập để sửa a mà vẫn dùng b.
output§§let s = "éa";⏎println!("{} {} {}", s.len(), s.chars().count(), &s[..2]);§3 2 é§é chiếm hai byte. Byte offset 2 là biên ký tự hợp lệ.
fill§[20, 30]§let values = [10, 20, 30, 40];⏎let middle: &[i32] = ___;⏎println!("{middle:?}");§&values[1..3]§Range loại chỉ số 3 và mượn các phần tử ở chỉ số 1, 2.
`],
["Điều khiển, struct & enum", "Chương 2–6", String.raw`
fill§12§let value = { let base = 4; ___ };⏎println!("{value}");§base * 3§Biểu thức đuôi không có dấu chấm phẩy nên block trả 12.
output§§let n = "12";⏎let n: u32 = n.parse().unwrap();⏎let n = if n > 10 { n / 5 } else { 0 };⏎println!("{n}");§2§Shadowing cho phép đổi kiểu. Chia số nguyên bỏ phần lẻ.
fill§6§let mut n = 0;⏎let answer = loop { n += 2; if n >= 5 { ___; } };⏎println!("{answer}");§break n§loop lấy giá trị truyền qua break làm giá trị biểu thức.
output§§struct Point { x: i32, y: i32 }⏎let original = Point { x: 3, y: 4 };⏎let other = Point { x: 9, ..original };⏎println!("{} {}", original.x, other.y);§3 4§Struct update sao chép y có kiểu Copy. original vẫn hợp lệ.
fill§5§enum State { New, Paid(u32) }⏎let s = State::Paid(5);⏎let n = match s { State::New => 0, ___ => amount };⏎println!("{n}");§State::Paid(amount)§Tuple variant cho phép bind payload trong pattern.
output§§let value = Some(4);⏎let out = value.map(|v| v * 2).filter(|v| *v > 10);⏎println!("{out:?}");§None§map tạo Some(8). filter loại vì 8 không lớn hơn 10.
fill§8§struct Counter(u32);⏎impl Counter { fn next(&mut self) { self.0 += 1; } }⏎let mut c = Counter(7);⏎___;⏎println!("{}", c.0);§c.next()§Method call tự mượn &mut c cho receiver &mut self.
output§§let mut hits = 0;⏎for n in 1..=5 { if n % 2 == 0 { continue; } hits += n; }⏎println!("{hits}");§9§continue bỏ qua 2 và 4. Range inclusive vẫn duyệt 5.
`],
["Collections & Result", "Chương 8–9 · Tuần 2", String.raw`
output§§let mut v = vec![1, 2];⏎let last = v.pop();⏎println!("{last:?} {:?}", v.get(1));§Some(2) None§pop lấy phần tử cuối. v còn một phần tử nên get(1) trả None.
fill§2§use std::collections::HashMap;⏎let mut counts = HashMap::new();⏎for key in ["a", "b", "a"] { *___ += 1; }⏎println!("{}", counts["a"]);§counts.entry(key).or_insert(0)§Entry mượn mutable giá trị hiện có hoặc chèn 0.
output§§let x: Result<u32, &str> = Err("offline");⏎let y = x.map(|n| n + 1).map_err(|e| e.len());⏎println!("{y:?}");§Err(7)§map không chạy với Err. map_err chuyển chuỗi thành số byte.
fill§Err("missing")§fn required(value: Option<u32>) -> Result<u32, &'static str> { ___ }⏎println!("{:?}", required(None));§value.ok_or("missing")§ok_or chuyển Some thành Ok và None thành Err.
output§§fn parse(s: &str) -> Result<u32, std::num::ParseIntError> {⏎    let value: u32 = s.parse()?;⏎    Ok(value + 1)⏎}⏎println!("{:?} {}", parse("41"), parse("oops").is_err());§Ok(42) true§? trả sớm ở lần parse lỗi và trích u32 ở lần thành công.
fill§Some(40)§let values = [20, 40];⏎let item: Option<i32> = values.get(1).___;⏎println!("{item:?}");§copied()§get trả Option<&i32>. copied tạo Option<i32> vì i32: Copy.
output§§let mut text = String::from("xin");⏎text.push_str(" chào");⏎println!("{} {}", text.len(), text.chars().count());§9 8§Chuỗi có tám scalar, trong đó à chiếm hai byte.
fill§42§let value: Result<u32, &str> = Err("bad");⏎let number = value.___;⏎println!("{number}");§unwrap_or(42)§Fallback 42 được dùng khi Result là Err.
`],
["Generics, traits & lifetimes", "Chương 10–11 · Tuần 3", String.raw`
fill§rust§fn first<'a>(x: &'a str, _unused: &str) -> ___ { x }⏎println!("{}", first("rust", "go"));§&'a str§Lifetime đầu ra phải được gắn rõ vào borrow x.
output§§#[derive(PartialEq, Eq)]⏎struct OrderId(u64);⏎println!("{}", OrderId(7) == OrderId(7));§true§PartialEq được derive theo field, cả hai có giá trị 7.
fill§id=7§use std::fmt::Display;⏎fn log<T: ___>(v: T) { println!("id={v}"); }⏎log(7u32);§Display§Placeholder {v} yêu cầu Display trên T.
output§§fn first<'a>(x: &'a str, _: &str) -> &'a str { x }⏎let left = String::from("left");⏎let out;⏎{ let right = String::from("right"); out = first(&left, &right); }⏎println!("{out}");§left§Output chỉ borrow x, nên việc right bị drop không ảnh hưởng.
fill§true§#[derive(PartialEq, Eq, ___)]⏎struct Id(u64);⏎let mut map = std::collections::HashMap::new();⏎map.insert(Id(2), "ok");⏎println!("{}", map.contains_key(&Id(2)));§Hash§HashMap yêu cầu Hash và Eq cho kiểu khóa.
compile§§fn invalid() -> &'static str {⏎    let local = String::from("short");⏎    &local⏎}⏎println!("{}", invalid());§Lỗi E0515 vì reference trỏ vào biến cục bộ.§local bị drop khi hàm kết thúc. Annotation static không kéo dài allocation.
fill§9§trait ReadId { fn id(&self) -> u64; }⏎struct Fake;⏎impl ReadId for Fake { fn id(&self) -> u64 { 9 } }⏎fn query(repo: &impl ___) -> u64 { repo.id() }⏎println!("{}", query(&Fake));§ReadId§Trait bound cung cấp method id và cho phép inject Fake.
output§§#[derive(Default)]⏎struct Config { retries: u32, verbose: bool }⏎let config = Config::default();⏎println!("{} {}", config.retries, config.verbose);§0 false§Derive Default dùng Default của từng field.
`],
["Modules, closures & iterators", "Chương 7, 12–14", String.raw`
output§§let v = vec![1, 2, 3, 4];⏎let total: i32 = v.iter().copied().filter(|n| n % 2 == 0).sum();⏎println!("{total} {}", v.len());§6 4§Chỉ 2 và 4 qua filter. iter mượn nên v còn dùng được.
fill§[2, 3]§let v = vec![1, 2];⏎let result: Vec<_> = v.into_iter().map(|n| n + 1).___;⏎println!("{result:?}");§collect()§collect tiêu thụ pipeline lazy và tạo Vec.
output§§let mut n = 0;⏎let mut bump = || { n += 1; n };⏎println!("{} {}", bump(), bump());§1 2§Closure mượn mutable n. Các đối số được đánh giá từ trái sang phải.
fill§8§mod inner { pub fn value() -> u32 { 8 } }⏎use inner::value ___ get;⏎println!("{}", get());§as§as đặt tên cục bộ khác cho import.
output§§let items = ["a", "bc", "def"];⏎let pipeline = items.iter().map(|s| s.len());⏎println!("{:?}", pipeline.skip(1).next());§Some(2)§skip(1) bỏ item đầu. next lấy độ dài bc.
fill§1§let parts = [Some(1), None, Some(3)];⏎let mut values = parts.into_iter().___;⏎println!("{}", values.next().unwrap());§flatten()§flatten biến iterator Option<T> thành iterator T, bỏ None.
output§§fn search<'a>(needle: &str, text: &'a str) -> Vec<&'a str> {⏎    text.lines().filter(|line| line.contains(needle)).collect()⏎}⏎println!("{:?}", search("ru", "rust\ngo\nruby"));§["rust", "ruby"]§lines trả slice mượn từ text. filter chỉ giữ dòng chứa ru.
fill§42§mod inner { pub struct Answer; impl Answer { pub fn get() -> u32 { 42 } } }⏎pub use inner::___;⏎println!("{}", Answer::get());§Answer§Re-export làm Answer có thể dùng qua đường dẫn hiện tại.
`],
["Smart pointers & pattern", "Chương 15, 18–20", String.raw`
fill§2§use std::rc::Rc;⏎let first = Rc::new(String::from("order"));⏎let second = Rc::___(&first);⏎println!("{}", Rc::strong_count(&second));§clone§Rc::clone tăng strong count. Hai handle cùng allocation.
output§§use std::cell::RefCell;⏎let c = RefCell::new(3);⏎let r = c.borrow();⏎println!("{} {}", *r, c.try_borrow_mut().is_err());§3 true§Shared guard còn sống nên try_borrow_mut báo Err.
fill§3§enum List { Node(i32, ___<List>), End }⏎let link = List::Node(3, Box::new(List::End));⏎if let List::Node(n, _) = link { println!("{n}"); }§Box§Indirection giúp enum đệ quy có kích thước biết trước.
output§§let value = Some(3);⏎let label = match value { Some(x) if x > 3 => "large", Some(1..=3) => "small", _ => "other" };⏎println!("{label}");§small§Guard đầu false. 3 nằm trong range inclusive.
fill§hi§use std::fmt::Display;⏎let value = String::from("hi");⏎let formatted: &___ Display = &value;⏎println!("{formatted}");§dyn§&dyn Display mượn một trait object và dispatch qua vtable.
output§§use std::rc::Rc;⏎let value = Rc::new(8);⏎let weak = Rc::downgrade(&value);⏎drop(value);⏎println!("{}", weak.upgrade().is_none());§true§Weak không giữ payload sống khi strong count về 0.
fill§6§fn apply(n: i32, f: fn(i32) -> i32) -> i32 { f(n) }⏎let result = apply(3, ___);⏎println!("{result}");§|n| n * 2§Closure không capture có thể coerce thành function pointer.
output§§macro_rules! doubled { ($v:expr) => { $v * 2 }; }⏎let k = 4;⏎println!("{}", doubled!((k + 3)));§14§Macro mở rộng biểu thức (k + 3) * 2.
`],
["Threads, futures & Tokio", "Chương 16–17, 21 · Tuần 4", String.raw`
output§§let t = std::thread::spawn(|| 10);⏎println!("{}", t.join().unwrap() + 2);§12§join chờ thread và trả output 10 trong Ok.
fill§[3]§use std::sync::{Arc, Mutex};⏎let orders = Arc::new(Mutex::new(Vec::new()));⏎let target = Arc::clone(&orders);⏎let worker = std::thread::spawn(move || ___);⏎worker.join().unwrap();⏎println!("{:?}", orders.lock().unwrap().as_slice());§target.lock().unwrap().push(3)§Guard giữ khóa khi sửa Vec và drop sau push.
output§§let (tx, rx) = std::sync::mpsc::channel();⏎tx.send(7).unwrap();⏎drop(tx);⏎println!("{:?} {}", rx.recv(), rx.recv().is_err());§Ok(7) true§recv đọc hết buffer trước khi báo disconnect.
fill§5§async fn compute() -> u32 { 5 }⏎let job = compute();⏎println!("{}", job.___);§await§Gọi async fn tạo Future. .await chờ output của future.
output§§async fn number() -> i32 { 3 }⏎let single = number().await;⏎let (a, b) = tokio::join!(number(), number());⏎println!("{single} {a} {b}");§3 3 3§join! poll hai future và trả tuple theo thứ tự đối số.
fill§9§let handle = tokio::spawn(async { 9_u32 });⏎println!("{}", handle.await.___);§unwrap()§Await JoinHandle trả Result<T, JoinError>.
output§§use std::sync::Mutex;⏎let lock = Mutex::new(10);⏎{ let mut guard = lock.lock().unwrap(); *guard += 1; }⏎println!("{}", *lock.lock().unwrap());§11§Guard đầu drop cuối block và giải phóng khóa.
fill§stop§let (tx, rx) = std::sync::mpsc::channel();⏎let task = std::thread::spawn(move || rx.recv().unwrap());⏎tx.send("stop").unwrap();⏎let command = task.___.unwrap();⏎println!("{command}");§join()§join chờ worker nhận tín hiệu và trả output.
`],
["Codegen, schema & mapping", "Tuần 5", String.raw`
fill§4§fn length_on_wire(len: usize) -> Result<u32, std::num::TryFromIntError> { ___ }⏎println!("{}", length_on_wire(4).unwrap());§u32::try_from(len)§TryFrom kiểm tra tràn khi thu hẹp kiểu số.
output§§fn memo_from_v1(memo: Option<&str>) -> &str { memo.unwrap_or("") }⏎println!("{} {}", memo_from_v1(None).len(), memo_from_v1(Some("hi")).len());§0 2§Ví dụ mô phỏng default rỗng khi reader mới đọc dữ liệu cũ chưa có field.
fill§order-1§struct Command { id: String }⏎fn map(id: &str) -> Command { Command { id: ___ } }⏎let command = { let frame = String::from("order-1"); map(&frame) };⏎println!("{}", command.id);§id.to_owned()§Command sở hữu id và dùng được sau khi buffer nguồn drop.
output§§let text = "éé";⏎let accepted = text.len() <= 3;⏎println!("{accepted}");§false§Hai scalar é chiếm bốn byte UTF-8.
fill§hello§fn decode(bytes: &[u8]) -> Result<&str, std::str::Utf8Error> { ___ }⏎println!("{}", decode(b"hello").unwrap());§std::str::from_utf8(bytes)§from_utf8 xác thực byte trước khi trả borrowed str.
output§§#[derive(Debug)]⏎enum Reply { Order(u64), Error(&'static str) }⏎let decoded = Reply::Error("INVALID");⏎println!("{decoded:?}");§Error("INVALID")§Enum minh họa một nhánh active có payload riêng như khi dùng schema union.
fill§INVALID_QUANTITY§let quantity = 0u32;⏎let code = match quantity { 0 => ___, _ => "OK" };⏎println!("{code}");§"INVALID_QUANTITY"§Map input sai thành mã cố định để client xử lý.
output§§use std::borrow::Cow;⏎fn name(text: &str) -> Cow<'_, str> {⏎    if text.is_empty() { Cow::Borrowed("unknown") } else { Cow::Borrowed(text) }⏎}⏎println!("{} {}", name(""), name("Ada"));§unknown Ada§Hai nhánh đều có thể trả borrowed text phù hợp.
`],
["RPC, repository & pagination", "Tuần 6", String.raw`
output§§fn status(qty: u32) -> Result<u32, &'static str> { if qty == 0 { Err("INVALID") } else { Ok(qty) } }⏎let code = status(0).map_or_else(|code| code, |_| "OK");⏎println!("{code}");§INVALID§map_or_else dùng closure đầu cho Err và closure sau cho Ok.
fill§[4, 6]§let ids = [2, 4, 6, 8];⏎let cursor = 2;⏎let page: Vec<_> = ids.into_iter().filter(|&id| id > cursor).___(2).collect();⏎println!("{page:?}");§take§Lọc ID sau cursor rồi take(2) giới hạn trang.
output§§enum Status { Open, Paid }⏎let order = Status::Paid;⏎let allowed = matches!(order, Status::Open);⏎println!("{allowed}");§false§Paid không khớp pattern Open.
fill§Err("NOT_FOUND")§fn get(order: Option<u64>) -> Result<u64, &'static str> { order.___("NOT_FOUND") }⏎println!("{:?}", get(None));§ok_or§Map None thành NotFound khi repo truy vấn thành công.
output§§let mut items = [(10, 3), (9, 9), (10, 1)];⏎items.sort_unstable();⏎println!("{items:?}");§[(9, 9), (10, 1), (10, 3)]§Tuple sắp theo cặp timestamp rồi ID.
fill§request-7§struct Context { request_id: String }⏎let ctx = Context { request_id: "request-7".into() };⏎let correlate: &str = ___;⏎println!("{correlate}");§&ctx.request_id§Borrow ID để dùng mà không move khỏi context.
output§§use std::cell::Cell;⏎let calls = Cell::new(0);⏎let app = || calls.set(calls.get() + 1);⏎let valid_wire_input = false;⏎if valid_wire_input { app(); }⏎println!("{}", calls.get());§0§Handler loại input trước use case. Fake không ghi nhận side effect.
fill§[7, 8]§let domain_ids = [7_u64, 8_u64];⏎let mut response = Vec::new();⏎response.___(domain_ids);⏎println!("{response:?}");§extend§extend điền collection mô phỏng trường List của response.
`],
["Retry, interop & hardening", "Tuần 7–8", String.raw`
fill§150§use std::time::Duration;⏎let budget = Duration::from_millis(500);⏎let elapsed = Duration::from_millis(350);⏎let left = budget.___(elapsed).unwrap();⏎println!("{}", left.as_millis());§checked_sub§checked_sub trả None nếu elapsed vượt budget.
output§§let mut saved = std::collections::HashMap::new();⏎let first = *saved.entry("key-1").or_insert(7);⏎let retry = *saved.entry("key-1").or_insert(9);⏎println!("{first} {retry}");§7 7§Entry đã tồn tại giữ kết quả cũ. Demo chỉ minh họa dedup theo key.
fill§false§let idempotent = false;⏎let temporary = true;⏎let may_retry = idempotent ___ temporary;⏎println!("{may_retry}");§&&§Cần đồng thời thỏa idempotency và lỗi tạm thời.
output§§use std::time::Duration;⏎let left = Duration::from_millis(200).checked_sub(Duration::from_millis(250));⏎println!("{}", left.is_none());§true§Checked subtraction trả None khi kết quả sẽ âm.
fill§Err("TOO_LARGE")§fn validate(text: &str) -> Result<&str, &'static str> {⏎    if text.len() > 4 { ___ } else { Ok(text) }⏎}⏎println!("{:?}", validate("ééé"));§Err("TOO_LARGE")§Ba scalar é chiếm sáu byte, vượt limit bốn byte.
output§§let mut pending = vec!["req-1", "req-2"];⏎let accepting = false;⏎let completed = pending.drain(..).count();⏎println!("{accepting} {completed} {}", pending.len());§false 2 0§Ví dụ mô phỏng đóng intake và hoàn tất hai request đang chờ.
fill§3§let quantity_wire: u32 = 3;⏎let quantity_domain: u64 = u64::___(quantity_wire);⏎println!("{quantity_domain}");§from§Widening u32 → u64 giữ nguyên giá trị và không thể thất bại.
output§§let codes = [(0, "OK"), (1, "NOT_FOUND")];⏎let wire_code = 9;⏎let mapped = codes.iter().find(|&&(n, _)| n == wire_code).map(|&(_, label)| label).unwrap_or("UNKNOWN");⏎println!("{mapped}");§UNKNOWN§Reader cũ cần fallback khi nhận mã mới chưa nhận diện.
`],
];

/* Revisions keep the old snippets available to already-saved attempts. */
const writtenTheoryRevisions = {
  3: {
    6: 'fill§9§trait ReadId { fn id(&self) -> u64; }⏎struct Book(u64);⏎impl ReadId for Book { fn id(&self) -> u64 { self.0 } }⏎fn id_of(value: &impl ___) -> u64 { value.id() }⏎println!("{}", id_of(&Book(9)));§ReadId§Trait bound cho phép thân hàm gọi id trên reference tới kiểu triển khai ReadId.',
  },
  7: {
    6: 'fill§None§let value = 256u16;⏎let narrowed = u8::___(value).ok();⏎println!("{narrowed:?}");§try_from§256 vượt phạm vi u8. try_from trả Err và ok chuyển Err thành None.',
  },
  8: {
    6: 'output§§let raw = Some(Some(7u8));⏎let flat = raw.flatten();⏎let absent: Option<Option<u8>> = Some(None);⏎println!("{flat:?} {:?}", absent.flatten());§Some(7) None§flatten bỏ một lớp Option. Some(None) trở thành None.',
    7: 'fill§12§let a: Result<u32, &str> = Ok(4);⏎let b = a.___(|x| Ok(x * 3));⏎println!("{}", b.unwrap());§and_then§and_then gọi closure trên Ok và giữ một lớp Result thay vì lồng hai lớp.',
  },
  9: {
    5: 'output§§let (tx, rx) = std::sync::mpsc::channel();⏎tx.send(2).unwrap();⏎tx.send(4).unwrap();⏎drop(tx);⏎println!("{}", rx.into_iter().sum::<i32>());§6§Sau khi mọi sender drop, iterator vẫn tiêu thụ dữ liệu đã buffer và dừng khi kênh hết item.',
  },
};
