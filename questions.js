/* Each section supplies one multiple-choice question per full exam.
   Columns: prompt | correct choice | distractors (3) | explanation. */
const choiceSections = [
[`Khởi động và Cargo`, `Chương 1`, `
Lệnh nào tạo mới một binary package tên orders?|cargo new orders|cargo init --lib orders|cargo build orders|rustc new orders|cargo new tạo thư mục và cấu trúc package; mặc định là binary.
Lệnh nào biên dịch khi cần rồi chạy binary?|cargo run|cargo check|cargo build|cargo fmt|cargo run thực hiện cả bước build và chạy.
Bạn muốn xem lỗi kiểu nhanh, không cần executable. Dùng lệnh nào?|cargo check|cargo run|cargo clean|cargo doc|cargo check kiểm tra mã mà bỏ bước codegen cuối.
Tệp nào khai báo edition và dependencies?|Cargo.toml|Cargo.lock|rust-toolchain.toml|src/main.rs|Cargo.toml là manifest của package.
Lệnh nào chọn profile tối ưu để tạo executable?|cargo build --release|cargo check --release|cargo build --debug|cargo fmt --release|--release chọn profile release; mặc định tối ưu và xuất vào target/release.
Tệp nguồn mặc định cho binary chính là gì?|src/main.rs|src/lib.rs|build.rs|main.rs|Cargo nhận diện src/main.rs là binary root theo quy ước.
Tùy chọn nào phân cách cờ Cargo và tham số dành cho binary?|-- trong cargo run -- search file.txt|-C trong cargo run -C search file.txt|--args trong cargo run --args search file.txt|--release trong cargo run --release search file.txt|Nội dung sau -- được truyền cho chương trình.
Lệnh nào chạy các test tự động của package?|cargo test|cargo check --tests|cargo fmt --check|cargo bench|cargo test build và chạy các test theo cấu hình target.
`],
[`Guessing Game`, `Chương 2`, `
Vì sao read_line(&mut guess) cần &mut?|Nó nối dữ liệu nhập vào String|Nó lấy ownership của String|Nó trả về String bất biến|Nó xóa String ở mọi lần gọi|read_line sửa buffer hiện có; nếu tái dùng buffer, hãy clear khi cần.
Để parse chuỗi đọc từ stdin thành u32, bước nào loại bỏ newline?|guess.trim().parse::<u32>()|guess.parse::<u32>()|guess.trim_end_matches(' ').parse::<u32>()|guess.replace(' ', "").parse::<u32>()|trim bỏ whitespace đầu/cuối; parse trả về Result.
Biểu thức guess.cmp(&secret) trả về gì?|Ordering|bool|Option<u32>|i32|Ordering là enum Less, Equal, Greater.
Khi parse thất bại, lệnh nào bắt đầu lượt đoán tiếp theo?|continue|break|return|drop(guess)|continue chuyển điều khiển sang lần lặp kế tiếp.
Giá trị của guess sau let guess: u32 = guess.trim().parse().expect("number"); thuộc kiểu nào?|u32|String|&str|Result<u32, _>|Khai báo thứ hai shadow binding cũ; expect lấy phần Ok hoặc panic.
Kiểu trả về khi gọi std::io::stdin().read_line(&mut s) là gì?|io::Result<usize>|Option<String>|Result<&str, bool>|String|Khi thành công, usize là số byte đọc được.
Điều gì xảy ra khi gọi expect trên Err?|Panic với thông điệp và thông tin lỗi|Trả Err cho caller|Trả giá trị default|Chờ nhập lại từ stdin|expect phù hợp khi coi thất bại là điều kiện khiến chương trình phải dừng.
Range 1..=100 có biên trên thế nào?|Bao gồm 100|Dừng ở 99|Bắt đầu ở 0|Chỉ chứa hai đầu mút|..= bao gồm cả đầu mút bên phải.
`],
[`Kiểu dữ liệu và điều khiển`, `Chương 3`, `
let x = { let y = 3; y + 1 }; thì x là gì?|4|()|3|Lỗi vì block không trả giá trị|Biểu thức cuối không có dấu chấm phẩy là giá trị block.
let x = { 5; }; thì x có kiểu gì?|()|i32|bool|!|Dấu chấm phẩy biến biểu thức thành statement; block trả unit.
Trong Rust, điều kiện của if phải có kiểu gì?|bool|i32|Option<bool>|Bất kỳ kiểu nào có Display|Rust không có implicit truthiness.
Giá trị của 7 / 3 khi cả hai toán hạng là i32?|2|2.333…|3|Panic|Chia số nguyên làm tròn về 0.
Kiểu của [0u8; 4] là gì?|[u8; 4]|Vec<u8>|&[u8]|(u8, u8, u8, u8)|Cú pháp lặp tạo array với kích thước là một phần của kiểu.
Với let p = (3, true); truy cập true bằng gì?|p.1|p[1]|p::1|p.2|Tuple dùng chỉ số dạng .n bắt đầu từ 0.
Vòng lặp nào hỗ trợ trả giá trị bằng break 42?|loop|while condition|for item in items|Cả for và while|loop (hoặc block có label) có thể nhận giá trị từ break.
Shadowing khác mut ở điểm nào?|Binding mới có thể đổi kiểu|Shadowing luôn đổi kiểu|mut tạo binding mới|mut chỉ dùng cho const|let x = ... có thể định nghĩa giá trị cùng tên với kiểu khác.
`],
[`Ownership, borrowing và slice`, `Chương 4`, `
let a = String::from("hi"); let b = a; println!("{a}"); có kết quả gì?|Lỗi biên dịch vì a đã bị move|In hi vì String là Copy|In chuỗi rỗng|Panic do double free|Ownership buffer chuyển sang b, nên dùng lại a bị từ chối.
let a = 42u32; let b = a; có thể dùng a tiếp vì sao?|u32 thực thi Copy|u32 được cấp phát heap|b là mutable reference|Phép gán ngầm gọi Clone với mọi kiểu|Kiểu Copy được sao chép ngầm khi gán.
Muốn hàm đọc cả String và string literal, tham số nên là gì?|&str|&String|String|&mut String|&str biểu diễn lát cắt UTF-8; &String có thể deref-coerce sang &str.
Khi nào có thể lấy &mut s sau khi tạo let r = &s?|Sau lần dùng cuối của r nếu không còn borrow xung đột|Ngay cả khi r sẽ được dùng sau|Chỉ sau khi gọi clone trên s|Chỉ khi s là Copy|Borrow có thể kết thúc tại lần dùng cuối, trước khi binding ra khỏi scope.
&"é"[0..1] làm gì khi chạy?|Panic vì biên byte nằm giữa ký tự|Trả về "é"|Trả về byte đầu dưới dạng &str|Compiler luôn báo lỗi chỉ số hằng|String slice phải bắt đầu và kết thúc tại ranh giới UTF-8.
Biểu thức &xs[1..3] trên [10, 20, 30, 40] xem phần tử nào?|20 và 30|10, 20 và 30|20, 30 và 40|Chỉ 30|Range bắt đầu tại 1 và loại trừ chỉ số 3.
Vì sao không thể trả &str trỏ vào String cục bộ?|String bị drop khi hàm kết thúc|String luôn nằm toàn bộ trên stack|&str bắt buộc có lifetime static|Trả reference luôn bị cấm|Trả String để chuyển ownership hoặc borrow từ đầu vào có lifetime phù hợp.
Điều gì thường xảy ra với buffer khi gọi String::clone() trên chuỗi có dữ liệu?|Tạo bản sao buffer độc lập|Chuyển buffer gốc sang bản clone|Hai chuỗi cùng sở hữu một buffer qua Arc|Bản clone chỉ là &str|Clone trên String tạo dữ liệu sở hữu độc lập, khác với copy reference.
`],
[`Struct và phương thức`, `Chương 5`, `
fn new(id: u64) -> Self trong impl Order là gì?|Associated function không nhận self|Instance method nhận &self|Closure|Trait object|Hàm liên kết không có receiver, gọi bằng Order::new(...).
Receiver nào thích hợp cho method cập nhật quantity?|&mut self|&self|Self::new|&'static self|&mut self cho phép sửa qua exclusive borrow mà không tiêu thụ instance.
Sau khi method nhận self được gọi trên kiểu non-Copy, điều gì thường xảy ra?|Instance bị move vào method|Instance luôn còn dùng được|Rust tự clone trước khi gọi|Method chỉ mượn instance|Receiver self lấy giá trị theo ownership.
Kiểu nào giúp phân biệt OrderId(u64) với UserId(u64)?|Hai tuple struct riêng|Hai type alias của u64|Hai biến const u64|Hai tên binding khác nhau|Tuple struct tạo kiểu danh nghĩa riêng biệt.
Khi khai báo let id = 7; trước Order { id }, cú pháp id có nghĩa gì?|Field shorthand cho id: id|Gán default 0|Bỏ khởi tạo trường id|Borrow id tự động|Field cùng tên binding có thể viết gọn.
Order { status, ..old } có thể làm gì với các trường String còn lại?|Move các trường lấy từ old|Luôn clone các trường từ old|Biến các trường thành references|Không cho phép trường non-Copy|Struct update có thể move các trường non-Copy; các trường Copy được sao chép.
Để hỗ trợ println!("{:?}", order), nên làm gì?|Implement hoặc derive Debug|Chỉ derive Clone|Implement From<String>|Chỉ khai báo order là pub|{:?} dùng trait Debug.
Điểm khác giữa struct Marker; và tuple struct Marker(u64); là gì?|Kiểu unit-like không chứa field|Unit-like chỉ dùng trong trait object|Tuple struct luôn Copy|Unit-like chỉ tạo được ở runtime|Unit-like struct hữu ích cho kiểu đánh dấu hoặc để gắn behavior.
`],
[`Enum, Option và match`, `Chương 6`, `
Để mỗi trạng thái đơn hàng mang dữ liệu riêng, dùng gì?|Enum với payload theo variant|Bool kèm tất cả field bắt buộc|Trait Copy cho status|Tuple chỉ có trạng thái dạng số|Enum biểu đạt những trạng thái hợp lệ và dữ liệu tương ứng.
match Option<i32> chỉ có nhánh Some(n) gây ra gì?|Lỗi vì thiếu trường hợp None|Trả 0 khi None|Panic ngầm khi None|Tự động gọi unwrap_or_default|match phải exhaustive.
if let Some(v) = item phù hợp khi nào?|Chỉ cần xử lý biến thể Some|Cần compiler buộc xử lý mọi variant|Cần khai báo kiểu generic|Cần tự động clone payload|if let xử lý một pattern và có thể có nhánh else.
Trong Option<T>, None mang bao nhiêu giá trị T?|0|1 giá trị mặc định|1 giá trị null thuộc T|Phụ thuộc T: Copy|None biểu thị vắng giá trị và không có payload.
let Some(x) = value else { return; }; làm gì khi value là None?|Thoát hàm ở nhánh else|Vẫn tạo x bằng Default|Panic tự động|Tạo x kiểu Option|let ... else yêu cầu nhánh else diverge, ví dụ return.
Với match n { 0 => "zero", _ => "other" }, _ có tác dụng gì?|Khớp các giá trị còn lại và không tạo binding|Khớp riêng 0|Binding tên _ để đọc sau|Bỏ qua toàn bộ match|Wildcard được thử theo thứ tự các nhánh.
Option::map làm gì với None?|Trả None, không gọi closure|Gọi closure với 0|Trả Err|Panic|map chỉ biến đổi payload bên trong Some.
Cho enum State { Open, Failed(String) }, cú pháp tạo lỗi đúng?|State::Failed(String::from("timeout"))|State::Failed { "timeout" }|State.Failed("timeout")|Failed::State(String::from("timeout"))|Variant tuple có constructor dưới path của enum.
`],
[`Package, crate và module`, `Chương 7`, `
Một package Cargo có thể chứa bao nhiêu library crate?|Tối đa một|Chính xác một|Không giới hạn|Tối đa hai|Package có thể chứa nhiều binary crate và tối đa một library crate.
crate::orders::Order bắt đầu tra path tại đâu?|Root của crate hiện tại|Root của workspace|Module cha trực tiếp|Crate dependency đầu tiên|crate:: là đường dẫn tuyệt đối trong crate hiện tại.
Trong module con, super::Config trỏ tới đâu?|Config trong module cha|Config từ prelude|Config trong bản build release|Config ở workspace cha|super đi lên một cấp module.
pub struct Order { id: u64 } và Order công khai. Caller bên ngoài module có đọc order.id được không?|Không, field id có visibility riêng|Có vì struct pub|Có nếu u64 là Copy|Có nếu dùng use Order|Từng trường struct cần khai báo visibility phù hợp.
pub use inner::Order; có tác dụng gì?|Re-export Order ở đường dẫn công khai mới nếu visibility cho phép|Sao chép source code của Order|Chỉ dùng được trong hàm hiện tại|Tạo một instance Order|Re-export thiết kế lại đường dẫn API.
mod orders; ở crate root dùng để làm gì?|Khai báo module và nạp nội dung từ file module theo quy ước|Import tự động mọi crate tên orders|Tạo package độc lập|Chạy hàm orders|Một module file có thể ở src/orders.rs hoặc src/orders/mod.rs.
Từ khóa nào giới hạn API trong crate hiện tại?|pub(crate)|pub(super::crate)|pub(workspace)|extern crate|pub(crate) cho các module cùng crate truy cập khi đường dẫn hợp lệ.
use a::Thing as AThing; giải quyết vấn đề gì?|Đặt bí danh để dùng cùng tên gốc từ nhiều module|Đổi định nghĩa Thing trong module a|Chuyển Thing thành trait|Tải a từ registry|as đặt tên cục bộ cho import.
`],
[`Vec, String và HashMap`, `Chương 8`, `
v.get(99) trên Vec có 2 phần tử trả gì?|None|Panic|Some(0)|Err(OutOfBounds)|get an toàn khi vượt biên, còn indexing [] sẽ panic.
Muốn đếm số lần xuất hiện mỗi từ, cập nhật HashMap hợp lý thế nào?|*map.entry(word).or_insert(0) += 1|map.insert(word, 1) mỗi lượt|map.remove(&word) mỗi lượt|*map.get(&word).unwrap() += 1|Entry API lấy hoặc tạo giá trị mutable cho mỗi khóa.
String::from("é").len() bằng bao nhiêu?|2|1|0|Phụ thuộc hệ điều hành|len trả số byte UTF-8.
Đọc các Unicode scalar value trong &str bằng gì?|s.chars()|s.bytes()|s[0..s.len()]|s.iter()|chars lặp trên Unicode scalar values; bytes lặp trên byte.
Tại sao không được push vào Vec trong khi còn dùng reference lấy từ Vec?|push có thể tái cấp phát và vô hiệu reference|push luôn move cả Vec qua hàm|Compiler cố giữ Vec đã sorted|Vec chỉ cho phép truy cập giá trị Copy|Borrow checker loại trừ mutable borrow đồng thời với shared borrow đang sống.
v.pop() trên Vec<T> trả kiểu gì?|Option<T>|T|&T|Result<T, usize>|Vec rỗng trả None, có phần tử thì chuyển ownership của phần tử cuối ra ngoài.
Khi HashMap::insert nhận key đã tồn tại, giá trị cũ ra sao?|Được thay và trả Some(cũ)|Được giữ và trả Err|Được append cạnh giá trị mới|Gây panic|insert thay value và trả lại value cũ nếu có.
Thứ tự duyệt HashMap có phù hợp để kiểm thử snapshot ổn định không?|Cần sắp xếp kết quả hoặc dùng cấu trúc có thứ tự|Có vì luôn là insertion order|Có vì khóa được sắp mặc định|Có vì luôn lặp theo thứ tự bucket cố định qua lần chạy|HashMap không cam kết thứ tự duyệt.
`],
[`Result, panic và lan truyền lỗi`, `Chương 9`, `
Lỗi đọc config do thiếu tệp nên biểu diễn ra sao để caller quyết định?|Result<Config, ConfigError>|panic! ở mọi caller|Option luôn, dù cần nguyên nhân|Config giả khi đọc lỗi|Result giữ cả dữ liệu thành công lẫn nguyên nhân thất bại.
Trong hàm trả Result<T, AppError>, thao tác io()? cần điều gì khi nó trả io::Error?|Có chuyển đổi lỗi tương thích, thường From<io::Error> for AppError|AppError phải Copy|T phải là io::Error|Hàm phải panic=abort|? có thể chuyển lỗi qua From khi lan truyền Result.
Muốn thêm ngữ cảnh vào parse error tại boundary, chọn gì?|map_err với thông tin field hoặc nguồn|unwrap_or_default mọi nơi|ok() trước khi map lỗi|map trên phần Ok|map_err biến đổi nhánh Err mà giữ giá trị Ok.
Gọi opt.ok_or(MyError)? trong hàm trả Result làm gì với None?|Trả Err(MyError) sớm|Trả Ok(None)|Bỏ qua statement|Panic|ok_or đổi Option thành Result trước khi ? lan truyền.
Khác biệt của profile panic = "abort" so với unwinding?|Dừng process mà không unwind stack|Cứu panic bằng Result tự động|Chuyển panic thành warning|Luôn chạy Drop của stack trước khi dừng|Abort tránh unwinding, nên không dựa vào stack destructors trong nhánh này.
Khi gọi File::open trả NotFound và muốn tạo tệp mới, nên làm gì?|match lỗi theo ErrorKind, xử lý NotFound riêng|Tạo tệp với bất kỳ Err nào|Chỉ so khớp chuỗi Display lỗi|Unwrap kết quả rồi kiểm tra path|ErrorKind giúp phân biệt thiếu file với quyền truy cập hay lỗi khác.
unwrap_or_else(fallback) trên Result hoạt động ra sao?|Chỉ chạy fallback trên Err|Luôn chạy fallback trước|Luôn panic trên Err|Chỉ chạy fallback trên Ok|Fallback được gọi với giá trị lỗi khi cần.
Khi nào expect hợp lý hơn ? trong bài test đơn vị?|Khi thất bại setup phải làm test fail với ngữ cảnh rõ|Khi lỗi mạng dự kiến là hành vi cần assert|Khi caller cần recovery tự động|Khi muốn giữ test pass dù setup lỗi|Trong test, panic do setup lỗi cho thấy test chưa thể xác nhận hành vi.
`],
[`Generics, traits và lifetimes`, `Chương 10`, `
fn print<T: Display>(v: T) yêu cầu gì?|T implement Display|T luôn là String|T phải là dyn Display|v được cấp phát heap|Trait bound cung cấp hành vi mà thân hàm được phép gọi.
Monomorphization nghĩa là gì?|Compiler chuyên biệt hóa mã generic cho các kiểu cụ thể được dùng|Mọi generics được boxing vào runtime|Một kiểu động được chọn bằng reflection|Generic nào cũng chỉ sinh một bản machine code|Đây là cơ chế dispatch tĩnh thường dùng cho generics.
fn first<'a>(a: &'a str, b: &str) -> &'a str có thể trả về gì trực tiếp?|a|b ở mọi lần gọi|Chuỗi String cục bộ qua &|&b.to_string()|Chữ ký ràng buộc lifetime đầu ra với borrow từ a.
Lifetime annotation có kéo dài thời gian sống của dữ liệu không?|Không, nó mô tả quan hệ lifetime|Có, mọi dữ liệu trở thành static|Có, nó ngăn drop cho đến khi app thoát|Có nếu trait bound Clone|Annotation giúp compiler kiểm tra quan hệ, không thay đổi việc cấp phát hay drop.
Trait implementation với cả trait và kiểu do crate khác định nghĩa thường bị gì?|Từ chối theo orphan rule|Được phép nếu có use trait|Được phép nếu crate bật release|Tự động biến thành newtype|Có thể dùng newtype cục bộ để có kiểu của mình.
impl Display trong vị trí kiểu trả về thường yêu cầu gì?|Mọi đường trả cùng một kiểu cụ thể ẩn|Cho phép trả bất kỳ kiểu Display khác nhau giữa các nhánh|Bắt buộc Box|Trả trait object bằng mặc định|Opaque return type ẩn kiểu tĩnh; muốn giá trị khác kiểu có thể dùng enum hoặc trait object.
Với fn name(&self) -> &str, quy tắc elision gắn lifetime trả về vào đâu?|Borrow của self|Lifetime static|Lifetime của kiểu trả về theo Display|Một lifetime mới không liên quan|Method có &self hoặc &mut self dùng lifetime receiver cho output đã elide.
Khi có where R: Read + Send, yêu cầu của R ra sao?|R phải implement cả Read và Send|R chỉ cần một trong hai|R phải là &mut dyn Read|R phải implement Sync thay cho Send|Dấu + nối các bound theo nghĩa đồng thời.
`],
[`Kiểm thử`, `Chương 11`, `
Test đặt dưới tests/orders.rs thường kiểm thử crate qua API nào?|API public như một crate bên ngoài|Tất cả method private mặc định|Chỉ API trong build.rs|Chỉ code có pub(crate)|Integration test trong tests/ là crate riêng, dùng public API.
#[cfg(test)] trên module tests có vai trò gì?|Chỉ compile module khi bật cấu hình test|Chạy module trước main mỗi lần build|Tạo một crate runtime mới|Bắt buộc tất cả hàm phải panic|Giữ mã test unit ngoài build thường.
cargo test parse chạy gì?|Các test có tên chứa parse|Chỉ test tên chính xác parse trong mọi trường hợp|Chỉ build không chạy|Tất cả test ngoại trừ parse|Đối số lọc theo tên; có thể dùng -- --exact để lọc chính xác.
Muốn xem println! cả khi test pass, dùng gì?|cargo test -- --nocapture|cargo test --release|cargo test -- --ignored|cargo test --quiet|--nocapture tắt capture output của test harness.
#[should_panic(expected = "invalid")] kiểm tra gì?|Panic có thông điệp chứa invalid|Hàm trả Err("invalid")|Mọi compiler error chứa invalid|Panic có thông điệp đúng tuyệt đối invalid|expected kiểm tra substring nhằm tránh pass vì panic nhầm.
Test trả Result<(), E> thất bại khi nào?|Khi trả Err hoặc panic|Khi trả Ok(())|Khi có dùng ?|Chỉ khi dùng should_panic|? có thể lan truyền lỗi setup trong test trả Result.
#[ignore] mặc định có tác dụng gì?|Test bị bỏ qua trong lượt chạy thường|File không được compile|Test bị khóa không chạy được|Test chỉ chạy khi release|Có thể chạy riêng test ignored bằng cargo test -- --ignored.
assert_eq!(actual, expected) cần khả năng nào từ kiểu dữ liệu?|So sánh PartialEq và in lỗi bằng Debug|Copy và Default|Display và Hash|Send và Sync|Macro so sánh và có thể in hai giá trị khi thất bại.
`],
[`Dự án CLI và I/O`, `Chương 12`, `
Tổ chức minigrep thế nào để dễ kiểm thử?|Đưa parsing và tìm kiếm vào lib, main ghép luồng và xử lý exit|Đưa toàn bộ logic vào main|Chỉ kiểm thử stdout thủ công|Đặt logic trong build.rs|Thư viện cho phép test logic trực tiếp, binary giữ nhiệm vụ I/O.
Nên ghi lỗi CLI ra đâu để pipeline stdout sạch?|stderr bằng eprintln!|stdout bằng println!|Cargo.lock|env var RUST_BACKTRACE|stderr tách thông báo lỗi khỏi dữ liệu đầu ra.
Giá trị args().next() thông thường đại diện gì?|Tên hoặc đường dẫn chương trình|Tham số do người dùng truyền đầu tiên|Biến môi trường đầu tiên|Nội dung file đầu tiên|Đối số 0 thường là tên hoặc đường dẫn được dùng khi gọi.
fn search<'a>(q: &str, text: &'a str) -> Vec<&'a str> vì sao kết quả gắn với text?|Kết quả là các dòng mượn từ text|Closure mượn q nên kết quả phải gắn với q|Vec luôn có lifetime static|q và text bắt buộc cùng allocation|Lifetime đầu ra mô tả nguồn dữ liệu của dòng trả về.
std::fs::read_to_string(path) cần điều gì ở nội dung tệp?|UTF-8 hợp lệ|Mỗi dòng ASCII|Có newline ở cuối|JSON hợp lệ|Tệp được đọc vào String nên lỗi nếu byte không hợp lệ UTF-8.
Tệp quá lớn để tải toàn bộ. Chọn cách đọc nào?|BufRead trên BufReader và xử lý từng dòng|read_to_string rồi clone|args().collect()|Đọc tệp vào const|Streaming giảm bộ nhớ đỉnh; cần xử lý Result mỗi dòng.
Biến môi trường dùng để bật tìm kiếm không phân biệt hoa thường nên được kiểm thử dễ nhất bằng cách nào?|Truyền cờ vào hàm tìm kiếm, đọc môi trường ở biên|Bắt hàm tìm kiếm luôn sửa environment|Dùng static mut cho mọi test|Đổi environment toàn máy khi chạy từng assertion|Logic nhận config rõ ràng giúp test độc lập.
Với CLI đọc tệp thất bại, exit status nên ra sao?|Khác 0|Luôn 0 nếu stderr có message|Luôn 0 với FileNotFound|Bằng số dòng đã đọc|Exit status giúp script nhận biết lỗi.
`],
[`Closures và iterators`, `Chương 13`, `
Sau let xs = v.iter().map(increment); khi nào mapping được chạy?|Khi iterator được tiêu thụ từng phần tử|Ngay khi gọi map toàn bộ|Chỉ khi drop xs|Khi compiler chạy cargo build|Iterator adapters lazy; collect, sum hay next kích hoạt công việc.
Phương thức nào duyệt mutable references của phần tử Vec?|iter_mut()|iter()|into_iter() trên Vec sở hữu|as_slice()|iter_mut sinh &mut T theo từng phần tử.
Để consume Vec<T> và lấy T từng phần tử, dùng gì?|v.into_iter()|v.iter()|v.iter_mut()|v.get(0)|into_iter trên Vec sở hữu chuyển ownership của từng phần tử.
Closure chỉ đọc captured variable bằng shared borrow có thể đáp ứng trait nào?|Fn|Chỉ FnMut|Chỉ FnOnce|Copy bắt buộc|Closure chỉ đọc có thể gọi lặp qua shared receiver.
Closure dùng drop(s) với s là String capture thường chỉ đáp ứng trait gọi nào?|FnOnce|Fn|FnMut|Không thể tạo closure|Lần gọi tiêu thụ s, nên không thể gọi lại như FnMut hoặc Fn.
v.iter().copied() có tác dụng gì khi T: Copy?|Chuyển iterator Item = &T thành Item = T|Clone cả Vec trước|Biến mọi phần tử thành &mut T|Sắp xếp v|copied sao chép từng phần tử được yêu cầu.
Iterator có Item = Option<T>. Muốn bỏ None và lấy T từ Some, dùng adapter nào?|flatten()|enumerate()|take(1)|rev()|Option đóng vai trò iterator có 0 hoặc 1 phần tử, nên flatten() giữ payload của Some.
collect::<Vec<_>>() trong pipeline có vai trò gì?|Tiêu thụ iterator để tạo Vec|Chỉ tạo adapter lazy mới|Thay đổi iterator gốc theo reference|Luôn trả một array|collect thực thi pipeline và xây collection theo kiểu đích.
`],
[`Cargo nâng cao và workspace`, `Chương 14`, `
Workspace Cargo chia sẻ thành phần nào theo mặc định?|Cargo.lock và thư mục target ở root|Một src/main.rs giữa mọi package|Mọi dependency tự động dùng chung|Một Cargo.toml thay thế toàn bộ manifest con|Workspace quản lý lockfile và output chung; package vẫn khai báo dependency cần dùng.
Comment tài liệu cho item kế tiếp bắt đầu bằng gì?|///|//|#![test]|/* doc */|/// là outer doc comment dùng bởi rustdoc.
Khối code ví dụ trong doc comment có thể được kiểm tra bằng gì?|cargo test|cargo clean|cargo install|cargo fmt --check|Rustdoc chạy doctest cho code block tương thích.
cargo test -p domain trong workspace chọn gì?|Package domain|Profile domain|Module domain trong mọi crate|Target OS domain|Cờ -p nhận package spec.
Để xem docs của package cùng dependencies ở trình duyệt, dùng gì?|cargo doc --open|cargo test --doc --open|cargo run --doc|cargo install --doc|cargo doc sinh tài liệu và --open mở trình duyệt.
Muốn xuất bản crate lên crates.io, lệnh tương ứng là gì?|cargo publish|cargo install|cargo login rồi cargo build|cargo package --release|cargo publish tải crate package lên registry đã chọn.
Khác nhau giữa cargo install và cargo add trong cách dùng phổ biến?|install cài binary, add khai báo dependency|install chỉnh Cargo.toml, add chạy app|Cả hai chỉ chỉnh Cargo.lock|Cả hai chỉ dùng với workspace|cargo add chỉnh manifest; cargo install dành cho executable.
Muốn điều chỉnh opt-level của profile release, sửa mục nào?|[profile.release] trong Cargo.toml|[dependencies.release] trong Cargo.lock|[package.opt] trong src/lib.rs|[target.release] trong build.rs|Profile cấu hình cách Cargo xây dựng artifacts.
`],
[`Smart pointers`, `Chương 15`, `
Làm sao đặt enum đệ quy List vào kiểu kích thước hữu hạn?|Dùng Box<List> cho bước đệ quy|Nhúng List trực tiếp vào chính nó|Derive Debug|Dùng type alias thay Box|Box có kích thước biết trước và chứa dữ liệu đằng sau con trỏ.
Rc<T> giải quyết nhu cầu gì?|Nhiều owner trên một luồng|Mutability đồng thời nhiều luồng|Reference static không cấp phát|Tạo deep clone mặc định|Rc đếm strong references với thao tác không atomic.
RefCell<T> kiểm tra borrow vào khi nào?|Runtime|Chỉ compile time|Lúc cargo fmt|Lúc process kết thúc|borrow_mut xung đột có thể panic; try_borrow_mut trả Result.
Weak<T> giúp phá vòng strong reference vì sao?|Không giữ payload sống bằng strong count|Nó tự clone sâu khi drop|Nó tự đồng bộ thread|Nó chuyển mọi Rc thành Box|upgrade trả Option vì payload có thể đã dropped.
Gọi drop(value) làm gì?|Move value vào std::mem::drop để hủy sớm khi phù hợp|Clone value|Bỏ qua Drop impl|Hủy biến nhưng cho phép đọc tiếp|Ownership đi vào drop, nên value non-Copy không còn dùng được.
Trait Deref thường cho phép gì?|Dùng * và deref coercion như &String sang &str|Tạo deep clone tự động|Dùng &mut qua mọi pointer immutable|Truyền arbitrary raw pointer an toàn|Deref mô tả truy cập kiểu đích qua shared pointer-like receiver.
Rc::clone(&p) thực hiện gì?|Tăng refcount, cùng trỏ vào allocation|Deep clone payload|Chuyển p thành Arc|Drop refcount cũ|Clone Rc nhân bản handle, không nhân bản T.
Kiểu nào cung cấp interior mutability có borrow checking động trong một thread?|RefCell<T>|Box<T>|&T|Option<T>|RefCell cho phép mượn mutable qua shared reference và kiểm tra rule khi chạy.
`],
[`Concurrency`, `Chương 16`, `
Arc<Mutex<Vec<Order>>> kết hợp hai cơ chế nào?|Shared ownership qua Arc và truy cập độc quyền qua Mutex|Deep clone và gửi dữ liệu qua channel|Shared ownership qua Mutex và lock qua Arc|Pinning và borrowing động|Arc mở rộng ownership đa luồng; MutexGuard kiểm soát critical section.
Khi nào một MutexGuard của std thường giải phóng lock?|Khi guard bị drop|Khi biến Mutex đổi tên|Khi gọi Arc::clone|Khi đổi thread name|RAII gắn lock với lifetime của guard.
Thread::spawn thường cần move closure trong tình huống nào?|Khi cần chuyển ownership dữ liệu cục bộ vào thread|Khi mọi biến đã là static và không capture|Khi muốn capture mutable reference đến stack sống ngắn|Khi bắt buộc trait Sync trên mọi capture|Thread có thể sống lâu hơn stack scope, nên chuyển dữ liệu sở hữu phù hợp.
Send mô tả thuộc tính gì?|Giá trị có thể chuyển qua thread an toàn|&T có thể chia sẻ qua thread|Có thể clone thread|Luôn truy cập không cần lock|Sync mô tả tính an toàn khi chia sẻ &T; Send mô tả chuyển ownership.
Chờ OS thread hoàn thành bằng API nào?|handle.join()|handle.poll()|handle.await trên std::thread::JoinHandle|handle.lock()|join chờ kết quả và báo Err nếu thread panic.
Receiver của std::sync::mpsc::channel thấy hết dữ liệu và mọi Sender đã drop. recv trả gì?|Err|Ok(None)|Chờ vô hạn|Panic mặc định|Channel bị disconnect; những tin đã buffer được đọc trước.
Vì sao Arc<RefCell<T>> không phải lựa chọn tổng quát để chia sẻ mutable giữa thread?|RefCell<T> không Sync; Arc không thêm locking cho T|Arc không có refcount|RefCell luôn Copy|Arc chỉ dùng với số nguyên|Arc chỉ đồng bộ refcount, còn payload phải có traits phù hợp.
Hai thread khóa A rồi B và B rồi A. Cải tiến trực tiếp là gì?|Thiết lập thứ tự lấy lock cố định|Thêm Arc::clone trước mỗi lock|Thay mọi guard bằng unwrap|Dùng tên biến khác cho locks|Thứ tự nhất quán ngăn vòng chờ từ cặp lock đó.
`],
[`Async, Future và Stream`, `Chương 17`, `
Gọi một async fn mà chưa await hay poll thường tạo gì?|Một Future chưa chạy thân hàm|Luôn spawn background thread|Kết quả T ngay|Stream tự lặp|Future của async fn được thực thi khi được poll.
Future::poll trả Pending có nghĩa gì?|Chưa sẵn sàng, cần wake phù hợp để poll lại|Thất bại vĩnh viễn|Chạy xong nhưng output rỗng|Tự động tạo thread mới|Runtime dùng cơ chế wake để lên lịch poll tiếp.
Khác biệt giữa join! và select! ở mức ý tưởng?|join! chờ tất cả; select! chọn một nhánh sẵn sàng theo cơ chế macro|join! luôn tạo OS threads; select! tuần tự|join! chỉ làm lỗi; select! chỉ làm thành công|Cả hai luôn chạy mọi nhánh đến hết|join gộp kết quả nhiều future, select điều khiển theo một nhánh.
Stream khác Future thường ở chỗ nào?|Stream có thể tạo nhiều item theo thời gian|Stream là Future với đúng một item|Stream luôn sinh item không chờ|Future luôn là Vec|Stream async tương tự iterator, lặp đến khi kết thúc.
Tại sao tránh std::thread::sleep trong async task thường?|Nó chặn worker thread thay vì yield cho runtime|Nó luôn panic trong async|Nó trả Pending vĩnh viễn|Nó bắt buộc tạo thêm runtime|Dùng sleep async để task khác có thể được lên lịch trong lúc chờ.
Pin hỗ trợ bảo đảm gì cho pointee !Unpin?|Địa chỉ ổn định theo hợp đồng pinning|Truy cập đồng thời mọi thread|Biến thành Copy|Không bao giờ bị drop|Một số future có thể phụ thuộc địa chỉ sau khi poll; pinning bảo vệ khỏi move pointee.
Gọi timeout(duration, future).await trả kiểu kết quả nào về ý tưởng?|Result<FutureOutput, Elapsed>|Option<FutureOutput> luôn|FutureOutput, panic nếu hết giờ|Result<(), JoinError>|Timeout bọc output của future; nếu output là Result thì kết quả lồng nhau.
await hai future lần lượt khác join ở điểm nào?|await lần lượt có thể trì hoãn poll future thứ hai đến khi cái đầu xong|await luôn đa luồng|join sẽ đợi cái đầu rồi mới poll cái thứ hai|Cả hai tự tạo mỗi future một thread|join có thể poll các future xen kẽ, hữu ích với công việc I/O độc lập.
`],
[`Trait objects và mô hình trạng thái`, `Chương 18`, `
Muốn lưu nhiều implementation khác kiểu có chung trait vào một Vec, dùng gì?|Vec<Box<dyn Draw>>|Vec<Draw> luôn hợp lệ|Vec<T> với một T lấy nhiều kiểu cùng lúc|Vec<&impl Draw> tự cho phép mọi kiểu|Box cung cấp kích thước cố định cho mỗi phần tử và dyn cho dynamic dispatch.
Dispatch khi gọi method qua &dyn Draw thường dựa vào gì?|Vtable|Macro có match trên tên kiểu|Copy trait|Hash của method|Trait object mang dữ liệu và metadata để gọi implementation tại runtime.
Một method generic trong trait, không có where Self: Sized, ảnh hưởng gì?|Có thể khiến trait không dyn-compatible|Tự chuyển method thành static|Bắt mọi caller chạy release|Không có ảnh hưởng đến trait objects|Trait object cần vtable với method có chữ ký phù hợp; generic method không dispatch được như thể.
Để giữ invariant một collection cập nhật cùng average, nên làm gì?|Giữ field private và cập nhật qua method|Cho phép caller sửa trực tiếp vector mà không cập nhật average|Đặt average là const|Expose raw pointer nội bộ|Encapsulation tập trung cập nhật trạng thái liên quan.
Trait object và generics thường khác nhau về lựa chọn implementation thế nào?|dyn dispatch tại runtime; generic thường dispatch tĩnh|dyn luôn monomorphize; generic luôn vtable|Cả hai chỉ chọn bằng env var|Cả hai luôn cần Box|Trait object hỗ trợ heterogeneity, generics giữ kiểu cụ thể khi compile.
Encode trạng thái Draft và Published bằng kiểu riêng cho lợi ích nào?|Chặn gọi API chỉ dành cho Published trên Draft ngay khi compile|Tự hỗ trợ serialize mọi kiểu|Cho phép thay đổi field private từ ngoài|Mọi trạng thái có cùng API dù được encode|Typestate thể hiện chuyển trạng thái qua chữ ký method.
Khi trạng thái là tập đóng và biết trước, cách biểu diễn đơn giản nào phù hợp?|Enum và match|Bắt buộc trait object|Raw pointer và unsafe|Một biến global String|Enum giúp match exhaustive và giữ payload riêng từng trạng thái.
Daemon nhận plugin mới implement cùng interface. Lý do chọn Box<dyn Plugin> là gì?|Cho phép mỗi instance có kiểu cụ thể khác nhau sau cùng một interface|Ép tất cả plugin thành một kiểu cụ thể|Giúp caller dùng method generic của mọi plugin tự do|Bắt phải sửa enum mỗi lần thêm plugin|Trait object giúp mở rộng các implementation qua một trait dyn-compatible.
`],
[`Patterns và destructuring`, `Chương 19`, `
Cú pháp nào dùng match guard?|Some(x) if x > 0 => x|Some(x if x > 0) => x|Some(x) where x > 0 => x|Some(x > 0) => x|Guard kiểm tra điều kiện sau khi pattern khớp.
Pattern n @ 1..=5 có tác dụng gì?|Khớp range và bind giá trị thành n|Gán n bằng cả range|Chỉ khớp n bằng 1|Đặt lifetime cho n|@ gắn binding với cả giá trị đã kiểm tra bởi pattern.
Ở let (x, ..) = (1, 2, 3); x có giá trị nào?|1|2|3|Toàn bộ tuple|.. bỏ qua các thành phần còn lại.
Or-pattern trong match phù hợp với tình huống nào?|Nhiều pattern dùng cùng thân nhánh|Một pattern phải chạy cả hai thân nhánh|Cần khai báo lifetime|Cần gán giá trị mặc định khi capture|Or-pattern dùng dấu gạch đứng để nối những pattern thay thế nhau.
Với struct Point { x: i32, y: i32 }, chỉ bind x bằng gì?|Point { x, .. }|Point(x, _)|Point[x]|Point { ..x }|Destructure trường theo tên, .. bỏ qua các field khác.
Vì sao let Some(x) = opt; đứng độc lập bị từ chối?|Some là refutable pattern, let thường cần irrefutable|let chỉ bind i32|Option không destructure được|Some bắt buộc match guard|Dùng if let, match hoặc let ... else để xử lý None.
Với giá trị String, let _ = s; khác let _s = s; ở điểm nào?|_ không bind và không move s, _s tạo binding và move|Cả hai luôn move|_s mượn s bất biến|_ gọi drop một cách tường minh|Tên có dấu gạch dưới vẫn là binding, khác wildcard đơn lẻ.
Nhánh Some(x) if x > 0 có được tính để bao phủ toàn bộ Some trong kiểm tra exhaustiveness không?|Không, cần nhánh cho các trường hợp khác|Có, compiler luôn giả định guard true|Có nếu x là i32|Có nếu match trả ()|Guard có thể false; compiler không xem nhánh có guard là bao phủ tổng quát.
`],
[`Unsafe, types, traits và macro`, `Chương 20`, `
unsafe block có cho phép bỏ qua borrow checker không?|Không, chỉ cho phép một số thao tác có hợp đồng an toàn|Có, mọi reference được coi là hợp lệ|Có nếu đặt trong unsafe fn|Có trong release|Các kiểm tra kiểu và borrow áp dụng; người viết phải giữ invariant thao tác unsafe.
Khác biệt của type Kilometers = i32 và struct Kilometers(i32)?|Alias cùng kiểu i32, newtype là kiểu riêng|Cả hai cùng kiểu i32|Alias tạo kiểu riêng còn newtype thì không|newtype không thể implement trait|Newtype giúp API phân biệt các đơn vị và áp dụng implementation riêng.
Associated type Item trong Iterator biểu diễn gì?|Kiểu phần tử được cố định trong mỗi implementation|Kiểu chỉ xác định khi next chạy lần đầu|Tên module chứa iterator|Số phần tử trong collection|Trait impl chọn Item, làm rõ kiểu của next.
<Dog as Animal>::name() có ích khi nào?|Cần chọn implementation trait rõ ràng|Cần cast Dog sang raw pointer|Cần gọi Drop trực tiếp|Cần clone Dog mà không có Clone|Fully qualified syntax giải quyết trường hợp có nhiều ứng viên.
Kiểu ! (never) biểu diễn gì?|Một biểu thức không trả về bình thường|Lỗi io::Error|Chỉ một giá trị unit|Boolean false|return, panic hoặc loop vô hạn là ví dụ diverging expressions.
Kiểu fn(i32) -> i32 có thể nhận closure nào thông thường?|Closure không capture môi trường với chữ ký tương thích|Mọi closure capture String|Chỉ closure FnOnce có capture|Closure async bất kỳ|Closure không capture có thể coerce sang function pointer.
macro_rules! thuộc loại macro nào?|Declarative macro theo pattern|Derive procedural macro|Attribute procedural macro|Build script|macro_rules! match token patterns và thay thế bằng expansion.
Trait Sub: Super yêu cầu gì với kiểu triển khai Sub?|Kiểu cũng phải implement Super|Kiểu chỉ implement Sub là tự sinh Super|Sub thay thế Super|Super phải là struct|Supertrait cho phép Sub dựa vào các method và bound từ Super.
`],
[`Thread pool và web server`, `Chương 21`, `
Ưu điểm của thread pool giới hạn kích thước so với thread mỗi request?|Giới hạn số worker và tái sử dụng thread|Tự động giới hạn cả queue mọi lúc|Mọi request luôn hoàn tất cùng lúc|Không còn I/O blocking|Số worker cố định kiểm soát concurrency; queue cần chính sách riêng.
Để worker thoát khi không còn công việc mới, dùng cơ chế nào?|Đóng sender và để worker kết thúc khi recv báo disconnect|join worker trước khi đóng sender|Giữ sender mãi trong worker|Drop receiver ngay cả khi cần drain hàng đợi|Worker có thể xử lý job đã buffer, sau đó recv báo disconnect.
Arc<Mutex<Receiver<Job>>> dùng trong ví dụ vì sao?|Nhiều worker cần chia sẻ một receiver mpsc và truy cập recv|Receiver mặc định Clone cho mọi worker|Job yêu cầu Mutex bên trong payload|Arc tự phát job cho mọi worker|std::sync::mpsc xây cho một receiver, nên đồng bộ truy cập từ nhiều worker.
Vì sao nên nhả lock receiver trước khi thực thi job?|Để worker khác có thể nhận job trong khi job hiện tại chạy|Để job hiện tại không bị drop|Vì recv chỉ chạy dưới async|Vì lock tự làm job fail|Nếu guard giữ trong suốt job thì các worker bị tuần tự hóa.
Một kết nối chậm giữ worker. Cách đo để xác định pool bị bão hòa?|Quan sát số worker bận, queue depth và latency|Chỉ đếm số dòng source|Chỉ quan sát Cargo.lock|Chỉ đo số lần cargo run|Các chỉ số liên quan trực tiếp đến năng lực phục vụ và thời gian chờ.
Job lưu trong queue sang worker khác thường cần bound nào?|FnOnce() + Send + 'static|Fn() + Copy + Sync ở mọi trường hợp|FnMut() và borrow stack tùy ý|Display + Debug|Closure chạy một lần, chuyển qua thread và không giữ borrow ngắn hạn.
Cách nào giúp giới hạn thời gian phục vụ request chậm trên server blocking?|Đặt I/O deadline hoặc read timeout và xử lý lỗi|Chỉ tăng số worker vô hạn|Bỏ xác nhận request|Chỉ thay stdout bằng stderr|Timeout tránh để kết nối chậm chiếm worker bất định.
Tại sao drop thread pool thường join worker sau khi gửi tín hiệu dừng?|Để xác nhận worker hoàn thành trước khi giải phóng tài nguyên|Để tự tăng số worker|Để giữ TCP listener mở|Để khôi phục mọi panic thành HTTP 200|Đóng intake rồi chờ worker là một chiến lược shutdown có thứ tự.
`],
[`Phụ lục Rust Book`, `Phụ lục A–G`, `
Từ khóa r#type có tác dụng gì?|Dùng type làm raw identifier trong vị trí được hỗ trợ|Biến type thành comment|Khai báo lifetime type|Định nghĩa type alias|Tiền tố r# cho phép dùng một số keyword làm identifier.
Biểu thức a..=b biểu diễn gì?|Range bao gồm b|Range loại b|Hai biểu thức tách bằng phép cộng|Pattern chỉ match a|Phụ lục cú pháp liệt kê ..= cho range inclusive.
Trait nào cho phép assert_eq! so sánh hai struct có ngữ nghĩa bằng nhau?|PartialEq; Debug để in nếu fail|Display duy nhất|Hash duy nhất|Default duy nhất|Đây là các trait thường derive nếu mọi trường tương thích.
Lệnh nào mở tài liệu đã cài kèm toolchain?|rustup doc --book|cargo run --book|rustc --book|cargo fmt --book|rustup doc tra tài liệu sẵn có của toolchain.
edition khai báo theo đơn vị nào?|Package trong Cargo.toml, áp dụng cho các crate mặc định của package|Toàn bộ máy tính|Mỗi struct|Mỗi hàm|Các crate dùng edition khác nhau vẫn có thể phụ thuộc lẫn nhau; edition định hướng cách biên dịch source.
Tùy chọn -Z thường gắn với điều gì?|Tính năng không ổn định trên nightly ở công cụ Rust|Các cờ stable mặc định của cargo fmt|Chuyển crate thành library|Tắt toàn bộ cảnh báo|Cờ không ổn định cần toolchain tương thích.
Rustc báo lỗi E0382. Muốn đọc giải thích chính thức từ CLI, dùng gì?|rustc --explain E0382|cargo fmt E0382|cargo test --doc E0382|rustup update E0382|rustc --explain hiển thị mô tả cùng ví dụ về mã lỗi.
Người muốn tìm hiểu cách quyết định thay đổi ngôn ngữ lớn nên tra quy trình nào?|RFC của Rust|Chỉ issue của Cargo.lock|Chỉ lịch release crate cá nhân|Cơ chế derive Debug|RFC là tài liệu thiết kế và thảo luận cho thay đổi Rust đáng kể.
`],
];

choiceSections.push(
[`Cargo workflow và review ownership`, `Tuần 1`, `
CI cần kiểm tra định dạng mà không sửa source. Lệnh nào phù hợp?|cargo fmt --check|cargo fmt|cargo clean|cargo rustc --check|--check báo lệch format mà không ghi lại.
Lệnh nào chạy lint Clippy và coi warning là lỗi?|cargo clippy -- -D warnings|cargo check -- -D clippy|cargo test -- --deny-clippy|cargo fmt -- -D warnings|-D warnings được chuyển cho Clippy/rustc.
Hàm fn validate(name: &str) trả bool. Gọi với String name ra sao để vẫn dùng được name?|validate(&name)|validate(name)|validate(name.into_bytes())|validate(&mut name.clone().into_bytes())|&String deref-coerce thành &str, chỉ mượn dữ liệu.
Hai biến String độc lập giữ nội dung giống nhau sau khi sửa biến gốc. Khởi tạo biến thứ hai bằng gì?|a.clone()|let b = a|let b = &a|let b = &mut a|Clone tạo bản sao sở hữu độc lập trước khi sửa biến gốc.
Muốn sửa hai phần tử khác nhau qua hai mutable reference cùng lúc, dùng công cụ nào?|split_at_mut để lấy hai lát không chồng nhau|Tạo &mut v[0] và &mut v[1] rồi giữ cả hai tùy ý|Dùng Arc riêng cho từng borrow từ Vec|Gọi as_slice hai lần|split_at_mut diễn đạt tính không chồng lấn cho compiler.
Làm sao nhận một slice gồm toàn bộ Vec mà không clone?|&v[..]|v.clone()|v.remove(0)|v.into_boxed_slice()|Mượn slice giữ ownership ở Vec.
Một String move vào use case và vẫn cần log ID sau đó. Cách thiết kế nào giữ ownership khi use case chỉ cần đọc?|Đổi input thành &str tại vị trí phù hợp|Clone cả request vô điều kiện|Đổi mọi dữ liệu thành &'static str|Dùng unsafe lấy địa chỉ cũ|Borrow thể hiện đúng hợp đồng khi use case không cần lưu giá trị.
Muốn đảm bảo sửa số lượng trong Order luôn đi qua validation, đặt tên và visibility thế nào?|Field private, expose method kiểm tra và cập nhật|Field pub và validate viết ở README|Field mutable global|Field pub và gọi clone trước mọi lần sửa|Field private giữ đường cập nhật tập trung vào method.
`],
[`Use case, repository và thiserror`, `Tuần 2`, `
Ai nên điều phối validate, tạo rồi lưu Order?|CreateOrder trong app|Client stub|Schema compiler|Database tự định nghĩa toàn bộ điều phối|App orchestration gọi domain và repository port.
Domain có cần phụ thuộc vào các module adapter để biết cách lưu không?|Không, domain giữ invariant độc lập|Có, domain phải import capnp|Có, domain phải mở TCP|Có, domain phải chọn mock cho mọi caller|Implementation lưu trữ thuộc adapter; domain giữ quy tắc nghiệp vụ.
#[from] trên field của variant thiserror sinh gì?|From cho kiểu nguồn và nhận diện source cho variant|Một trait Repository|Display cho mọi dependency|Cơ chế retry lỗi|thiserror tạo chuyển đổi From dùng được với ?.
Kiểm thử CreateOrder thành công mà không mạng nên dùng gì?|In-memory repository thực thi cùng port|Kết nối RPC production|Bỏ gọi save trong mã test|Đổi hàm thành trả constant khi cfg(test)|Fake theo cùng contract giúp kiểm thử hành vi thật của use case.
Kiểm tra số lượng bằng 0 nên diễn ra ở đâu để cả CLI lẫn RPC đều bị chặn?|Trong domain constructor hoặc method giữ invariant|Chỉ ở schema RPC|Chỉ trong test client|Chỉ khi repo chạy production|Domain validation dùng chung cho mọi entry point.
Kết hợp #[derive(Error, Debug)] với #[error("...")] để làm gì?|Sinh Error và định dạng Display cho lỗi|Gán status code tự động|Biến lỗi thành Option|Chuyển lỗi thành log line mặc định|Error hỗ trợ source; #[error] mô tả Display.
Port OrderRepository nên biểu diễn điều gì?|Các thao tác lưu/truy vấn mà app cần bằng kiểu nội bộ|Chi tiết frame RPC và schema reader|URL của DB cụ thể|Tên cột của adapter trong domain|Dependency inversion giữ contract hướng theo nhu cầu app.
Khi model OrderStatus cố ý không có trạng thái “paid nhưng chưa tạo”, ích lợi là gì?|Một số trạng thái vô nghĩa không biểu diễn được|Skip mọi validation số lượng|Bắt buộc schema thay nullable|Mọi transition hợp lệ tự động|Kiểu encode tổ hợp hợp lệ; transition vẫn cần kiểm tra.
`],
[`Test fake, derive và config`, `Tuần 3`, `
Muốn test nhánh repository thất bại một cách xác định, dùng gì?|Fake được cấu hình trả RepoError cho lần gọi|Rút ngẫu nhiên mạng ở server thật|Đổi lỗi thành unwrap trong use case|Đợi timeout production|Fake kiểm soát điều kiện lỗi, giúp test nhanh và lặp lại được.
Cặp trait nào thường cần cho newtype làm khóa HashMap?|Eq và Hash|Debug và Clone|Display và Send|Copy và Default|HashMap dựa vào Eq và Hash nhất quán.
Nếu a == b theo Eq, Hash phải tuân theo điều gì?|a và b phải cho cùng hash với cùng hasher|Hash bắt buộc khác nhau|Chỉ khi a là reference|Không cần tương thích|Khóa bằng nhau cần cùng hash; collision của khóa khác nhau vẫn có thể xảy ra.
Đưa DTO reader chỉ sống theo request vào background task. Thiết kế nào phù hợp?|Map phần cần dùng thành command sở hữu dữ liệu trước khi spawn|Kéo dài lifetime bằng annotation tùy ý|Giữ request bằng reference stack|'static buộc dữ liệu thật phải sống mãi|Kiểu sở hữu dễ di chuyển qua boundary; chỉ copy những field cần.
Kiểu thích hợp cho cấu hình timeout trong app là gì?|std::time::Duration|String chưa parse ở mọi call site|usize không ghi đơn vị|bool|Duration giữ đơn vị rõ ràng; parse và kiểm tra khi nạp config.
muốn xác minh retry budget được tính độc lập với chỉnh đồng hồ hệ thống. Dùng mốc nào?|Instant|SystemTime kể từ Unix epoch|Chuỗi thời gian local|Giờ trong env|Instant phù hợp cho elapsed monotonic; SystemTime là đồng hồ wall-clock.
App nên biến lỗi repo thành gì khi trả ra transport?|Kiểu lỗi ứng dụng phân biệt nguyên nhân, transport tự map|String từ Debug của database|Mã Cap’n Proto ở domain|Panic toàn process|App giữ ngữ nghĩa lỗi; transport giữ contract công khai.
Default config và override endpoint nên được áp dụng khi nào?|Trong bước dựng và validate Config lúc khởi động|Trong mỗi domain method|Trên mỗi lần truy cập repo bằng đọc env lại|Chỉ trong test production|Một Config hợp lệ đưa vào nơi cần dùng giúp dễ thử và tránh parse lặp.
`],
[`Tokio, tracing và kiểm thử concurrency`, `Tuần 4`, `
tokio::spawn trên runtime đa thread cần future thường có bounds nào?|Send + 'static|Copy + Eq|Unpin + Clone|Sync + Display|Task có thể được chuyển thread và sống lâu hơn scope gọi; output cũng có bounds phù hợp.
Khi dùng std::sync::Mutex trong async, chiến lược nào lành mạnh cho đoạn đồng bộ ngắn?|Giữ guard trong scope ngắn và nhả trước .await|Giữ guard trong suốt gọi mạng|Gọi blocking sleep trong lock|Chuyển mọi lock thành raw pointer|Giữ synchronous guard qua .await có thể block, deadlock hoặc làm future không Send.
Tracing span khác event ra sao?|Span có khoảng thời gian và context; event ghi một thời điểm|Span chỉ là chuỗi; event mới có dữ liệu có cấu trúc|Span luôn tương đương OS thread|Event luôn tự có request ID từ mạng|Dùng span để nhóm sự kiện theo một thao tác.
Muốn test 10 task tạo order, test nên assert gì sau khi join?|Kết quả từng task, 10 ID duy nhất và repo có 10 đơn đúng|Chỉ assert không panic ở task cha|Chỉ đếm số lần log|Dùng sleep rồi kiểm tra một ID|Join giúp đợi tất cả và kiểm tra invariant chung lẫn lỗi từng task.
Timeout bọc lời gọi mạng đã gửi request. Timeout có cho biết server chưa tạo order không?|Không, kết quả tại server có thể chưa biết|Có, request chắc chắn đã rollback|Có, vì runtime hủy từ xa hoàn toàn|Có, nếu client dùng Arc|Deadline nằm phía caller; side effect từ xa có thể đã xảy ra.
Drop tokio::task::JoinHandle thông thường có hiệu ứng nào?|Tách handle; task có thể tiếp tục|Luôn abort task ngay|Join đồng bộ rồi drop|Trả lỗi cho task qua channel bắt buộc|Muốn hủy cần abort hoặc tín hiệu cancellation phù hợp.
Muốn attach request fields xuyên qua .await với tracing, chọn gì?|Instrument future hoặc dùng #[instrument] phù hợp|Giữ Span::enter guard qua mọi await|Gán thread name bằng request ID|Chỉ thêm Debug vào request|Instrument enter/exit span theo mỗi lần future được poll.
Một composition root ở service shell nên làm gì?|Nạp config, tạo adapters, inject use case rồi bắt đầu server|Chứa domain logic tính tổng giá|Đưa tracing subscriber vào từng domain entity|Lưu request state bằng mutable global|main có trách nhiệm lắp ghép các thành phần.
`],
[`Cap’n Proto schema, codegen và mapping`, `Tuần 5`, `
Schema có các ordinal @0, @1. Thêm field tương thích thông thường dùng số nào?|@2|Chèn @0 và renumber field cũ|@4|Dùng lại @1|Giữ ordinal cũ và thêm ordinal tiếp theo theo thứ tự tiến hóa.
Crate nào thường chạy schema compiler trong build.rs?|capnpc|capnp-rpc|thiserror|tokio|capnpc hỗ trợ generate bindings; cách dùng compiler tiêu chuẩn cần binary capnp.
File Rust sinh trong quá trình build thường được đọc từ đâu?|OUT_DIR qua include!|Thư mục bất kỳ theo cwd production|Cargo.lock|Biến PATH trỏ vào tệp .rs|OUT_DIR là thư mục output dành riêng cho build script.
Field Text khác Data thế nào?|Text biểu diễn UTF-8; Data là byte tùy ý|Cả hai chỉ nhận ASCII|Data chỉ nhận số i64|Text là schema enum|Hai kiểu có mục đích khác nhau trong hợp đồng với Rust và C++.
Lợi ích của mapping DTO → command riêng là gì?|Cô lập generated types và chuyển đổi/validate dữ liệu tại biên|Bỏ mọi validation domain|Tự động đảm bảo retry an toàn|Không cần schema nữa|Adapter chịu trách nhiệm chuyển giữa kiểu wire và kiểu app.
Reader mới đọc message cũ thiếu field mới dùng giá trị nào?|Default theo schema|Luôn trả parse error|Luôn là chuỗi rỗng dù kiểu Int32|Dùng giá trị đã ghi ở field trước|Thêm field với default có ngữ nghĩa tương thích là cách tiến hóa phổ biến.
Để build script ghi rõ phụ thuộc tệp schema, dùng gì?|cargo:rerun-if-changed=path/to/file.capnp|cargo fmt -- path/to/file.capnp|cargo clean trong main|println! trong handler RPC|Build script phát chỉ thị để Cargo chạy lại khi schema thay đổi.
Schema union hữu ích để giải quyết gì?|Một trong nhiều kết quả có payload khác nhau|Bảo đảm retry|Thay thế mọi enum và field list|Tạo class C++ tự động với inheritance|Union mang discriminant và trường active, ví dụ thành công hoặc lỗi.
`],
[`Cap’n Proto RPC server`, `Tuần 6`, `
Luồng handler mỏng hợp lý nhất là gì?|Decode → map/validate → gọi use case → build response|Decode → gọi DB trực tiếp → bỏ qua domain|Build response → validate sau|Clone toàn bộ request vào domain|Handler giữ logic giao thức; use case và domain giữ hành vi nghiệp vụ.
Để build danh sách response với generated builder, cần gì?|Khởi tạo list với số phần tử hợp lệ rồi điền theo index|Set list length vô hạn|Push trực tiếp mọi Vec bằng phép gán tự động|Chép Rust struct vào raw wire|Cap’n Proto dùng builder do codegen tạo; kiểm tra giới hạn và chuyển kiểu số an toàn.
Pagination đáng tin cậy cần gì ngoài limit?|Thứ tự ổn định và cursor tương thích với thứ tự|Thứ tự HashMap ở runtime|Tải mọi order vào một response|Dùng timestamp không kèm tie-breaker khi có trùng|Cursor và cách sắp phải hỗ trợ tiếp tục không lặp/bỏ item trong contract đã định.
Correlation ID nên được propagate thế nào?|Đưa vào span cho request và chuyển cho downstream khi contract hỗ trợ|Dùng cùng một ID cho mọi request|Đặt bằng full payload|Chỉ lập sau khi xử lý response xong|ID giúp liên kết log theo luồng xử lý.
Integration test muốn phát hiện lỗi wiring RPC nên kiểm thử gì?|Khởi động server cục bộ, gọi stub thật và đọc response|Chỉ gọi hàm mapper trực tiếp|Chỉ deserialize schema trên giấy|Chỉ grep log startup|Test end-to-end qua transport thực sẽ bắt lỗi wiring và mapping.
Response khi domain từ chối chuyển trạng thái nên ra sao?|Mã ứng dụng ổn định, không lộ lỗi nội bộ|Chuỗi Debug tùy ý gọi từ app|Panic để client tự biết|Luôn trả success và log lỗi|Map lỗi sang contract để client xử lý bằng máy.
Cách xác minh domain/app độc lập Cap’n Proto tốt nhất là gì?|Adapter phụ thuộc app/domain, và kiểm tra dependency/import chiều ngược không có|Đặt module capnp trong domain nhưng không gọi ngay|Luôn dùng cùng generated types trong mọi layer|Gói tất cả code trong main|Biên kiến trúc cần được phản ánh trong dependency và kiểu.
Nếu dùng các names minh họa CreateOrder, GetOrder, ListOrders, CancelOrder, integration test nên có gì?|Ít nhất một luồng thành công cho cả bốn và các lỗi contract quan trọng|Chỉ gọi CreateOrder bốn lần|Chỉ gọi mapper cho ListOrders|Một smoke test port mở|Mỗi method có wiring và response riêng cần được xác nhận.
`],
[`C++ interop, retry và idempotency`, `Tuần 7`, `
Ai triển khai port PaymentClient bằng generated RPC stub?|Outbound adapter|Entity Order|Schema literal|Unit test harness mặc định|Adapter cụ thể chuyển payment input sang giao thức và map output trở lại.
Khi nào retry một lệnh tạo order sau timeout hợp lý hơn?|Có idempotency key ổn định, downstream dedup, lỗi tạm thời, budget phù hợp|Dùng key mới mỗi lần|Retry tất cả lỗi validation|Restart server trước mỗi lần|Retry an toàn cần contract chống trùng và chính sách giới hạn.
Client gửi cùng idempotency key nhưng payload nghiệp vụ khác. Nên làm gì?|Báo conflict theo contract|Thực thi lần nữa như request mới|Âm thầm trả success cũ cho payload mới|Xóa record cũ trước rồi tạo lại|Key gắn với cùng ý định, nên cần kiểm tra payload tương ứng.
MockPaymentClient nên cung cấp gì để test mapping timeout?|Kết quả timeout được cấu hình, có thể đếm số lần gọi|RPC thật từ C++ bắt buộc|Luôn trả success|Phụ thuộc Internet|Fake giúp test lỗi và retry policy một cách xác định.
Endpoint downstream đặt ở đâu?|Config đã validate, inject vào outbound adapter|Hard-code trong Order entity|Đưa vào mỗi order ID|Đặt vào Cargo.lock|Endpoint là chi tiết triển khai có thể đổi theo môi trường.
Hợp đồng Rust–C++ cần thống nhất gì?|Cùng schema, ordinals, units, lỗi và semantics|Hai struct tên giống nhau là đủ|ABI của Rust String qua mạng|Dùng enum ordinal tùy từng ngôn ngữ|Wire schema và ngữ nghĩa là điểm chung; kiểu generated cụ thể khác nhau.
Retry budget tổng cần tính các khoảng nào?|Thời gian gọi từng lần và backoff, trong deadline tổng|Chỉ thời gian chờ response cuối|Chỉ số lần gọi, không thời gian|Chỉ lúc server rảnh|Deadline ngăn tổng thời gian bị kéo dài vì retry và backoff.
Để kiểm tra interop khi chưa có C++ service, bằng chứng tốt nhất có thể làm gì?|Compile chung schema ở hai toolchain và test fixtures hợp đồng nếu có|Gọi rust-only fake rồi coi là C++ live test|Tự đổi ordinal của C++|Không cần đọc schema|Fixtures/compile xác minh phần contract; chạy thật còn là bước khác.
`],
[`Hardening và capstone`, `Tuần 8`, `
Khi client gửi list rất lớn, nên kiểm tra limit khi nào?|Trước khi cấp phát, map toàn bộ hoặc gọi use case|Sau khi clone và xử lý xong|Sau khi gửi response|Chỉ trong benchmark|Kiểm tra sớm tránh công việc vượt giới hạn; các giới hạn decode cũng cần cấu hình ở biên.
Pipeline graceful shutdown hợp lý?|Ngừng nhận mới, thông báo hủy/drain, chờ với deadline|Join vô hạn trước khi gửi tín hiệu|Drop tài nguyên trước khi cho task biết|Chỉ log rồi nhận request như cũ|Tách thời điểm bắt đầu shutdown, thông báo và đợi task kết thúc.
Muốn giảm clone ở mapping mà app chỉ đọc, ưu tiên gì?|Mượn dữ liệu nơi lifetime phù hợp, allocate khi cần sở hữu|Clone toàn bộ request tại mỗi layer|Đổi thành &'static bằng leak|Dùng raw pointer để né borrowing|Owned và borrowed APIs cần phản ánh nhu cầu sử dụng.
Mã lỗi transport có thể phát triển an toàn ra sao?|Giữ giá trị và ngữ nghĩa mã cũ; thêm mã mới có tài liệu|Dùng lại mã cũ cho lỗi không liên quan|Dùng string Debug làm mã|Xóa mã cũ khi thêm field|Mã ổn định là một phần API dành cho caller.
Tên getter hợp với cách đặt tên Rust cho field id là gì?|id()|get_id() luôn bắt buộc|getId()|IDGetter()|API Guidelines thường bỏ tiền tố get_ cho getter đơn giản.
Để xác nhận schema evolution trước tag capstone, test gì?|Old reader đọc message mới và new reader đọc message cũ|Chỉ biên dịch version mới|Chỉ đổi tên file schema|Chỉ kiểm tra diff Cargo.lock|Kiểm tra cả hai chiều bằng fixtures phù hợp, cùng hành vi default.
Coverage quan trọng cho shutdown có request đang xử lý là gì?|Xác nhận intake dừng và task được drain hoặc kết thúc theo deadline|Chỉ assert log shutdown tồn tại|Chỉ gọi Ctrl+C thủ công một lần|Chỉ test API khi server tắt|Hành vi runtime cần được đồng bộ và kiểm tra có giới hạn trong test.
Checklist hoàn tất capstone nên gồm gì?|Chạy test/fmt/clippy, demo RPC, cập nhật README và tag mốc đã xác minh|Chỉ tag trước khi test|Chỉ build debug|Bỏ docs codegen vì mã tự giải thích|Các kiểm tra và tài liệu là một phần tiêu chí bàn giao.
`]
);
