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
[`Option, Result và thiserror`, `Tuần 2`, `
Ai nên điều phối validate, tạo rồi lưu Order?|CreateOrder trong app|Client stub|Schema compiler|Database tự định nghĩa toàn bộ điều phối|App orchestration gọi domain và repository port.
Domain có cần phụ thuộc vào các module adapter để biết cách lưu không?|Không, domain giữ invariant độc lập|Có, domain phải import capnp|Có, domain phải mở TCP|Có, domain phải chọn mock cho mọi caller|Implementation lưu trữ thuộc adapter; domain giữ quy tắc nghiệp vụ.
#[from] trên field của variant thiserror sinh gì?|From cho kiểu nguồn và nhận diện source cho variant|Một trait Repository|Display cho mọi dependency|Cơ chế retry lỗi|thiserror tạo chuyển đổi From dùng được với ?.
Kiểm thử CreateOrder thành công mà không mạng nên dùng gì?|In-memory repository thực thi cùng port|Kết nối RPC production|Bỏ gọi save trong mã test|Đổi hàm thành trả constant khi cfg(test)|Fake theo cùng contract giúp kiểm thử hành vi thật của use case.
Kiểm tra số lượng bằng 0 nên diễn ra ở đâu để cả CLI lẫn RPC đều bị chặn?|Trong domain constructor hoặc method giữ invariant|Chỉ ở schema RPC|Chỉ trong test client|Chỉ khi repo chạy production|Domain validation dùng chung cho mọi entry point.
Kết hợp #[derive(Error, Debug)] với #[error("...")] để làm gì?|Sinh Error và định dạng Display cho lỗi|Gán status code tự động|Biến lỗi thành Option|Chuyển lỗi thành log line mặc định|Error hỗ trợ source; #[error] mô tả Display.
Port OrderRepository nên biểu diễn điều gì?|Các thao tác lưu/truy vấn mà app cần bằng kiểu nội bộ|Chi tiết frame RPC và schema reader|URL của DB cụ thể|Tên cột của adapter trong domain|Dependency inversion giữ contract hướng theo nhu cầu app.
Khi model OrderStatus cố ý không có trạng thái “paid nhưng chưa tạo”, ích lợi là gì?|Một số trạng thái vô nghĩa không biểu diễn được|Skip mọi validation số lượng|Bắt buộc schema thay nullable|Mọi transition hợp lệ tự động|Kiểu encode tổ hợp hợp lệ; transition vẫn cần kiểm tra.
`],
[`Trait, lifetime và kiểu lỗi`, `Tuần 3`, `
Muốn test nhánh repository thất bại một cách xác định, dùng gì?|Fake được cấu hình trả RepoError cho lần gọi|Rút ngẫu nhiên mạng ở server thật|Đổi lỗi thành unwrap trong use case|Đợi timeout production|Fake kiểm soát điều kiện lỗi, giúp test nhanh và lặp lại được.
Cặp trait nào thường cần cho newtype làm khóa HashMap?|Eq và Hash|Debug và Clone|Display và Send|Copy và Default|HashMap dựa vào Eq và Hash nhất quán.
Nếu a == b theo Eq, Hash phải tuân theo điều gì?|a và b phải cho cùng hash với cùng hasher|Hash bắt buộc khác nhau|Chỉ khi a là reference|Không cần tương thích|Khóa bằng nhau cần cùng hash; collision của khóa khác nhau vẫn có thể xảy ra.
Đưa DTO reader chỉ sống theo request vào background task. Thiết kế nào phù hợp?|Map phần cần dùng thành command sở hữu dữ liệu trước khi spawn|Kéo dài lifetime bằng annotation tùy ý|Giữ request bằng reference stack|'static buộc dữ liệu thật phải sống mãi|Kiểu sở hữu dễ di chuyển qua boundary; chỉ copy những field cần.
Kiểu thích hợp cho cấu hình timeout trong app là gì?|std::time::Duration|String chưa parse ở mọi call site|usize không ghi đơn vị|bool|Duration giữ đơn vị rõ ràng; parse và kiểm tra khi nạp config.
muốn xác minh retry budget được tính độc lập với chỉnh đồng hồ hệ thống. Dùng mốc nào?|Instant|SystemTime kể từ Unix epoch|Chuỗi thời gian local|Giờ trong env|Instant phù hợp cho elapsed monotonic; SystemTime là đồng hồ wall-clock.
App nên biến lỗi repo thành gì khi trả ra transport?|Kiểu lỗi ứng dụng phân biệt nguyên nhân, transport tự map|String từ Debug của database|Mã Cap’n Proto ở domain|Panic toàn process|App giữ ngữ nghĩa lỗi; transport giữ contract công khai.
Default config và override endpoint nên được áp dụng khi nào?|Trong bước dựng và validate Config lúc khởi động|Trong mỗi domain method|Trên mỗi lần truy cập repo bằng đọc env lại|Chỉ trong test production|Một Config hợp lệ đưa vào nơi cần dùng giúp dễ thử và tránh parse lặp.
`],
[`Tokio, tracing và concurrency`, `Tuần 4`, `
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
[`Giao thức RPC và hợp đồng lỗi`, `Tuần 6`, `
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
[`Giới hạn đầu vào và graceful shutdown`, `Tuần 8`, `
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

/* One group per section above. Append revisions so their saved IDs stay stable.
   Slot 1–8 places a question in a fixed exam.
   A negative slot retires the previous question and the original from new exams.
   Slot 0 adds a question to the bank and random exams only. */
const choiceRevisions = [
String.raw`
1§Cargo.toml cho phép nhiều phiên bản, còn lần build dùng phiên bản đã khóa. Xem phiên bản Cargo đã resolve ở đâu?§Cargo.lock§Cargo.toml§rust-toolchain.toml§target/debug§Manifest ghi yêu cầu dependency. Lockfile ghi phiên bản thực tế đã được resolve.
`,
String.raw`
2§Buffer đang chứa "12". Lần đọc tiếp theo nối "3\n" vào buffer. Sau trim và parse::<u32>(), kết quả là gì?§Ok(123)§Ok(3)§Ok(12)§Err vì trim giữ newline cuối§read_line nối vào String. Muốn mỗi lượt chỉ dùng input mới, hãy clear buffer trước lần đọc kế tiếp.
0§read_line(&mut s) trả Ok(0) với stdin chưa lỗi. Điều đó thường cho biết gì?§Không còn byte để đọc vì đã gặp EOF§Người dùng vừa nhập một dòng chỉ có newline§Parse số nguyên cho ra 0§Buffer tự động được xóa§Dòng trống có newline vẫn đọc được ít nhất một byte. Ok(0) mô tả EOF.
`,
String.raw`
3§Cho let x = 255u8;. Bộ kết quả của x.checked_add(1), x.wrapping_add(1), x.saturating_add(1) theo thứ tự là gì?§None, 0, 255§Some(0), 0, 255§None, 255, 0§Some(255), 0, 0§checked_add báo tràn, wrapping_add quay về 0 theo độ rộng 8 bit, saturating_add giữ ở biên 255.
0§let total = { let n = 5; n * 2; }; println!("{total:?}"); in gì?§()§10§5§Lỗi vì println! yêu cầu Display§Dấu chấm phẩy sau n * 2 khiến block trả unit. {:?} in unit bằng Debug.
`,
String.raw`
4§let mut s = String::from("a"); let r = &s; s.push('b'); println!("{r}"); xảy ra điều gì?§Lỗi biên dịch vì r vẫn được dùng sau khi push cần mượn mutable§In a vì r giữ bản sao cũ§In ab vì push luôn dùng buffer cũ§Panic nếu cấp phát lại, còn compiler cho qua§Shared borrow còn được dùng ở println! nên chồng lên mutable borrow của push.
0§Với let s = "éx"; gọi s.get(..1) cho kết quả gì?§None§Some("é")§Panic do slice tách giữa ký tự§Lỗi biên dịch vì get chỉ nhận một chỉ số nguyên§get với range kiểm biên byte UTF-8 và trả None cho range không hợp lệ.
`,
String.raw`
-2§Một struct có field quantity: u32 thông thường. Receiver nào cho phép đổi field tại chỗ và giữ instance để caller dùng tiếp?§&mut self§&self§self§Không có receiver§Field u32 thông thường cần quyền truy cập mutable. self sẽ tiêu thụ giá trị non-Copy của caller.
5§Cho struct Order { name: String, quantity: u32 }. Sau let new = Order { quantity: 8, ..old }; biểu thức nào vẫn hợp lệ?§old.quantity§old.name.len()§drop(old)§old.name.clone()§Chỉ name được lấy từ old và bị move. quantity của old vẫn có thể đọc riêng.
-3§Cho Cart không implement Copy và có fn into_owner(self) -> String. Sau let owner = cart.into_owner(); gọi cart.count() có biên dịch không?§Không, into_owner đã lấy ownership của cart§Có, vì chỉ field owner bị move tại caller§Có, nếu count chỉ nhận &self§Không, vì mọi lời gọi method đều move receiver§Receiver self nhận toàn bộ Cart theo giá trị. Caller không còn Cart để mượn qua count.
`,
String.raw`
6§let opt = Some(String::from("cam")); sau if let Some(s) = opt.as_ref() { println!("{s}"); }, opt có trạng thái gì?§Vẫn là Some(String) và còn dùng được§Trở thành None vì if let đã lấy payload§Không còn dùng được vì String bị move§Được đổi vĩnh viễn thành Option<&String>§as_ref tạo một Option chứa borrow. if let nhận borrow đó và không lấy ownership của String.
`,
String.raw`
-4§Order là pub struct của crate thư viện; field id không có pub. Một binary dùng API của thư viện có đọc order.id trực tiếp được không?§Không, field có visibility riêng§Có, vì binary cùng package nên cùng crate§Có, vì u64 là Copy§Có, nếu import Order bằng use§Binary và library là hai crate. Public struct không làm field trở thành public.
7§Một package có cả src/main.rs và src/lib.rs. crate:: ở trong main.rs bắt đầu tại đâu?§Crate root của binary§Crate root của library trong cùng package§Thư mục gốc Cargo workspace§Module cha của main.rs§Cả hai target là crate riêng. Binary có thể dùng library qua tên crate và API public.
`,
String.raw`
8§let mut v = vec![String::from("a"), String::from("b")]; let x = v.pop(); kiểu của x và độ dài của v là gì?§Option<String> và 1§Option<&String> và 1§String và 2§Option<String> và 2§pop lấy ownership phần tử cuối ra khỏi Vec và giảm len đi 1.
0§let s = "mèo"; s.len() và s.chars().count() lần lượt là gì?§4 và 3§3 và 3§4 và 4§5 và 3§m và o mỗi ký tự chiếm một byte, è chiếm hai byte. Tổng là bốn byte và ba scalar.
`,
String.raw`
1§fn next(s: &str) -> Option<u32> { let n = s.parse::<u32>().ok()?; n.checked_add(1) } trả gì với "x"?§None§Err(ParseIntError)§Some(0)§Panic do ?§ok chuyển lỗi parse thành None. ? trong hàm trả Option trả None sớm.
0§Giả sử fn fallback() -> u32 in "fallback" rồi trả 9. Ok::<u32, &str>(2).unwrap_or(fallback()) có in gì và trả gì?§In fallback, trả 2§Không in, trả 2§In fallback, trả 9§Không in, trả 9§Đối số fallback() được đánh giá trước khi gọi unwrap_or. Muốn chỉ gọi ở nhánh Err, dùng unwrap_or_else.
-8§Cho fn read() -> Result<String, std::io::Error> và fn load() -> Result<String, AppError> { let s = read()?; Ok(s) }. Nếu read trả Err(io_error), load làm gì khi có impl From<std::io::Error> for AppError?§Trả sớm Err với AppError chuyển từ io_error§Panic rồi bỏ qua impl From§Chuyển Err thành Ok(String::new())§Tiếp tục đến Ok(s) và đặt s thành AppError§? lấy giá trị từ Ok. Với Err, nó chuyển kiểu lỗi phù hợp rồi trả sớm.
`,
String.raw`
2§fn first(x: &str, y: &str) -> &str { x } đứng riêng. Compiler xử lý thế nào?§Báo lifetime đầu ra chưa rõ dù thân hàm chỉ trả x§Suy ra đầu ra mượn x vì compiler đọc thân hàm§Suy ra cả x và y là &'static str§Trả &str có lifetime bằng scope của hàm first§Elision cho x và y hai lifetime khác nhau. Viết fn first<'a>(x: &'a str, y: &str) -> &'a str để chỉ nguồn của output.
0§T: 'static trong bound của spawned task có cho phép T = String và được drop khi task xong không?§Có, String sở hữu dữ liệu và đáp ứng bound này§Không, phải dùng &'static String§Không, String phải tồn tại tới cuối process§Có, vì bound tự chuyển String thành Copy§Bound hạn chế borrow ngắn nằm trong kiểu. Giá trị sở hữu vẫn được drop bình thường.
-5§Trong crate của bạn, có thể viết trực tiếp impl std::fmt::Display for Vec<u8> không?§Không, cả trait lẫn kiểu đều từ ngoài crate§Có, vì crate dùng Vec<u8> trong một hàm public§Có, nếu dùng use std::fmt::Display§Có, vì u8 cụ thể khiến Vec trở thành kiểu cục bộ§Orphan rule từ chối implementation này. Có thể định nghĩa newtype cục bộ bọc Vec rồi implement Display cho newtype.
-6§fn label(ok: bool) -> impl Display { if ok { 1u32 } else { "lỗi" } } có biên dịch không?§Không, hai nhánh trả hai kiểu cụ thể khác nhau§Có, vì u32 và &str đều implement Display§Có, Rust tự chuyển cả hai nhánh thành String§Có, impl Display tự boxing từng nhánh§Kiểu trả impl Trait ẩn một kiểu cụ thể. Dùng một kiểu chung, ví dụ String, nếu muốn hai nhánh trả được.
`,
String.raw`
3§Test ví dụ mã nằm trong doc comment của public function để giữ tài liệu chạy đúng. Dùng cơ chế nào?§Doctest của rustdoc qua cargo test --doc§Unit test chỉ chạy khi cargo build§Integration test bắt buộc viết lại ví dụ vào tests/§cargo fmt --check tự chạy ví dụ§Rustdoc trích và kiểm thử code block Rust phù hợp trong tài liệu. --doc chọn phần doctest.
`,
String.raw`
4§Đọc từ BufReader bằng BufRead::lines() và đọc từ String bằng str::lines(). Hai kiểu Item lần lượt là gì?§io::Result<String> và &str§String và io::Result<&str>§io::Result<&str> và String§&str và &str§Đọc từ stream có thể lỗi và mỗi dòng được sở hữu. Chuỗi đã ở bộ nhớ cho slice mượn.
`,
String.raw`
5§Với let v = vec![1, 2]; let it = v.iter().copied().filter(|n| *n > 0); kiểu của n trong predicate và Item của it lần lượt là gì?§&i32 và i32§i32 và &i32§i32 và i32§&&i32 và &i32§copied cho i32. filter mượn item để gọi predicate rồi chuyển item gốc đi tiếp.
0§let s = String::from("hi"); let f = move || s.len(); f() có thể được gọi nhiều lần không?§Có, closure sở hữu s và mỗi lần gọi chỉ đọc s§Không, move bắt buộc closure chỉ là FnOnce§Không, lần gọi đầu tự drop s§Có, vì String được copy vào mỗi lần gọi§move chọn cách capture. Trait gọi phụ thuộc thân closure dùng capture ra sao.
`,
String.raw`
6§Workspace có pricing và cli. Lệnh chỉ chọn package pricing để chạy kiểm thử là gì?§cargo test -p pricing§cargo test pricing§cargo test --workspace -- pricing§cargo run -p pricing§-p chọn package. Đối số vị trí pricing của cargo test lọc theo tên test.
`,
String.raw`
7§let x = RefCell::new(1); let view = x.borrow(); let denied = x.try_borrow_mut().is_err(); drop(view); let allowed = x.try_borrow_mut().is_ok(); hai biến bool là gì?§true, true§false, true§true, false§Lỗi biên dịch do borrow checker cấm lời gọi đầu§RefCell kiểm lúc chạy. Guard shared cản borrow mutable cho tới khi bị drop.
0§let owner = Rc::new(1); let weak = Rc::downgrade(&owner); drop(owner); weak.upgrade() trả gì?§None§Some(Rc giữ 1)§Err(WeakError)§Panic§Weak giữ liên kết yếu. Payload đã drop khi strong count về 0.
`,
String.raw`
8§Channel std::sync::mpsc đang rỗng nhưng một Sender clone còn sống. recv() và try_recv() có hành vi nào?§recv chờ; try_recv báo Empty§Cả hai báo Disconnected§recv báo Empty; try_recv chờ§Cả hai trả Ok(None)§Sender còn sống có thể gửi tiếp. try_recv phân biệt rỗng tạm thời với disconnect.
`,
String.raw`
1§async fn work() { println!("chạy"); } rồi trong main: let f = work(); drop(f); println!("xong"); stdout là gì?§Chỉ xong§chạy rồi xong§xong rồi chạy§Lỗi biên dịch vì gọi async fn từ main đồng bộ§Gọi hàm tạo future. Thân async chưa chạy vì future bị drop trước khi được poll.
0§timeout(d, rpc).await trả Ok(Err(e)) khi rpc có output Result<Order, RpcError>. Điều gì đã xảy ra?§Future RPC hoàn tất trước hạn và tự trả lỗi e§Lớp timeout hết hạn§Task bị detach và chưa có kết quả§RPC thành công nhưng dữ liệu Order rỗng§Ok ngoài cho biết future đã hoàn tất. Err bên trong đến từ RPC. Hết hạn sẽ ở Err ngoài.
`,
String.raw`
2§Trait có fn draw(&self) và fn inspect<T>(&self, value: T) where Self: Sized. Giả sử các yêu cầu dyn khác đều thỏa. Có thể làm gì qua &dyn Trait?§Gọi draw, còn inspect cần receiver kiểu Sized phù hợp§Gọi cả hai vì T suy ra lúc chạy§Chỉ gọi inspect vì có bound Sized§Không tạo được &dyn Trait vì trait có bất kỳ method generic nào§where Self: Sized loại method đó khỏi interface dispatch động. draw vẫn dùng được qua vtable.
`,
String.raw`
3§Cho let opt = Some(String::from("x")); và if let Some(s) = &opt { ... }. s có kiểu gì?§&String§String§&mut String§Option<&String>§Khi match shared reference tới enum, match ergonomics bind payload bằng shared reference.
0§match Some(4) { Some(n @ 1..=5) if n % 2 == 1 => "lẻ", Some(2 | 4) => "chẵn", _ => "khác" } cho giá trị nào?§"chẵn"§"lẻ"§"khác"§Lỗi vì nhánh đầu đã bắt mọi giá trị 1 đến 5§Range nhánh đầu khớp nhưng guard sai. Nhánh Some(2 | 4) mới được chọn.
`,
String.raw`
4§let scale = 3; let f: fn(i32) -> i32 = |x| x * scale; có biên dịch không?§Không, closure capture scale nên không coerce thành fn pointer§Có, vì scale là kiểu Copy§Có, vì chữ ký đầu vào và đầu ra đúng§Không, vì mọi closure đều bị cấm dùng với fn pointer§Closure không capture có thể coerce thành fn pointer. Capture, kể cả một số nguyên Copy, vẫn cần môi trường.
0§&str và str khác nhau thế nào về kích thước kiểu?§&str có kích thước biết trước, str là kiểu có kích thước động§Cả hai luôn có kích thước bằng số byte của text§str có kích thước một con trỏ, &str thay đổi theo text§str và &str là hai tên của chung một kiểu§str trực tiếp chứa vùng UTF-8 chưa biết độ dài ở compile time. &str mang địa chỉ và độ dài.
`,
String.raw`
5§Queue còn hai job, mọi Sender đã drop và worker dùng for job in receiver. Sau đó worker làm gì?§Xử lý hai job rồi thoát vòng lặp§Thoát ngay và bỏ hai job đã buffer§Xử lý một job rồi chờ sender mới§Panic ngay tại job đầu tiên§Kênh vẫn cho đọc dữ liệu đã buffer sau khi ngắt kết nối. Vòng for kết thúc khi hết dữ liệu và sender.
`,
String.raw`
6§Manifest Cargo vắng trường edition. Cargo chọn edition nào vì tương thích ngược?§2015§2018§2021§Edition mới nhất mà rustc hỗ trợ§Cargo mặc định 2015 cho manifest thiếu trường này. Giá trị cargo new ghi vào manifest mới là chuyện riêng.
0§Bạn gặp ví dụ của sách dùng Rust cũ. Nên kiểm gì để so sánh chính xác với Rust Book stable hiện tại?§Edition, phiên bản toolchain và cách đánh số chương§Chỉ phiên bản VS Code§Chỉ tên thư mục dự án§Chỉ Cargo.lock để suy ra edition nguồn§Edition khai ở manifest. Toolchain xác định compiler và thư viện sẵn có. Các ấn bản có thể đổi số chương.
`,
String.raw`
-4§Muốn b giữ bản sao nội dung gốc, sau đó sửa a mà vẫn in được cả hai String độc lập. Nên khai báo b thế nào?§let b = a.clone();§let b = a;§let b = &a;§let b = &mut a;§clone cho b ownership riêng. Phép gán trực tiếp move a, còn reference chỉ mượn dữ liệu.
-8§Module domain cung cấp pub struct Order với field quantity: u32 private. Code ở module khác, không phải hậu duệ, cập nhật quantity bằng cách nào nếu có pub fn set_quantity(&mut self, n: u32) -> Result<(), Error>?§Gọi set_quantity, nhận Result và xử lý lỗi validation§Gán trực tiếp order.quantity = n vì Order là pub§Gán trực tiếp nếu trước đó dùng use Order§Gọi set_quantity qua shared borrow &Order§Field private đóng đường gán trực tiếp ở caller này. Method nhận &mut self và là nơi kiểm đầu vào.
`,
String.raw`
7§Nếu số lượng 0 bị từ chối trước khi lưu, test use case nên kiểm thêm điều gì ngoài lỗi trả về?§Repository fake ghi nhận 0 lần gọi save§Repository fake nhận một Order rồi tự xóa§Mã lỗi cụ thể của HTTP server§Config bắt buộc có endpoint production§Đếm số lần gọi kiểm được invariant về side effect ngay cả khi test chạy không có mạng.
`,
String.raw`
-6§Một truy vấn repository trả Result<Option<Order>, RepoError>. Ok(None) khác Err(e) thế nào?§Ok(None) là truy vấn thành công nhưng không tìm thấy; Err(e) là truy vấn thất bại§Cả hai nghĩa là không tồn tại order§Ok(None) là timeout; Err(e) là order không tồn tại§Ok(None) biểu thị lỗi mapping schema§Hai lớp biểu diễn hai câu hỏi riêng: truy vấn có chạy thành công không và dữ liệu có tồn tại không.
`,
String.raw`
8§Đo elapsed để tính deadline trong Tokio, đồng hồ hệ thống có thể bị chỉnh. Nên dùng loại mốc nào?§Instant§SystemTime§Duration đứng riêng làm mốc thời điểm bắt đầu§Một chuỗi giờ local§Instant phù hợp để đo thời gian trôi. Duration biểu diễn khoảng thời gian, không tự ghi thời điểm bắt đầu.
-4§Mười task tạo đơn đều trả Ok nhưng repo chỉ có chín ID phân biệt. Quan sát nào đúng nếu mỗi lệnh phải tạo một ID riêng?§Invariant ID duy nhất bị vi phạm dù từng task đều báo Ok§Invariant vẫn đúng vì mọi task đã join thành công§Chắc chắn Tokio đã tự retry một lệnh§Có thể suy ra Mutex chưa từng được khóa§Kết quả từng task và trạng thái tổng hợp là hai bằng chứng riêng. Ok của từng task chưa đủ chứng minh ID khác nhau.
`,
String.raw`
1§Thêm memo @2 :Text = "" vào schema cũ có hai field. Reader cũ đọc message mới và reader mới đọc message cũ thấy gì?§Reader cũ đọc được field cũ; reader mới thấy memo rỗng§Reader cũ từ chối vì kích thước khác; reader mới thấy lỗi thiếu field§Reader cũ thấy memo rỗng; reader mới không đọc được field cũ§Cả hai đều phải có schema mới để đọc message§Ordinal và kiểu cũ được giữ ổn định. Reader mới có default khi field thêm chưa có trong message.
0§Phân biệt binary capnp, crate capnpc và crate capnp trong Rust. Phương án nào đúng?§Compiler schema, tích hợp codegen lúc build, thư viện đọc/ghi message§Thư viện Rust đọc message, compiler riêng cho C++, runtime Tokio§Compiler schema, thư viện HTTP, crate xử lý retry§Ba tên cùng chỉ capnp-rpc§Tài liệu phân biệt công cụ compile, build dependency bọc công cụ và runtime library đọc/ghi.
-3§Một crate dùng build.rs để sinh bindings Rust từ schema bằng capnpc, rồi include! file đó. Trên máy build sạch thiếu binary capnp, lỗi sẽ xuất hiện ở đâu nếu không có bindings dựng sẵn?§Ở bước build script gọi schema compiler§Khi RPC client bắt đầu gửi request§Khi C++ đọc response đầu tiên§Khi rustfmt chạy trên file Cargo.lock§Codegen là một phần của build. Build script cần schema compiler để tạo file trước khi Rust dùng include!.
`,
String.raw`
-8§RPC trả dữ liệu hợp lệ về cú pháp nhưng yêu cầu hủy đơn đã thanh toán. Thành phần nào quyết định chuyển trạng thái này có được phép?§Domain áp quy tắc trạng thái; adapter map lỗi thành phản hồi§Schema compiler quyết định từ ordinal của status§Generated reader quyết định từ byte length của payload§Client quyết định thay server dựa trên sách hướng dẫn§Adapter kiểm dữ liệu giao thức. Domain giữ invariant nghiệp vụ và app điều phối.
0§ListOrders có hai đơn cùng created_at. Vì sao cursor chỉ chứa created_at có thể thiếu đơn ở trang kế tiếp?§Timestamp trùng không xác định một vị trí duy nhất; thêm id làm khóa phụ§Cursor phải chứa toàn bộ payload mới có thứ tự§Timestamp được tự đổi khi đọc lần hai§HashMap luôn đảo thứ tự khi tạo trang tiếp theo§Dùng thứ tự và cursor nhất quán như (created_at, id) để phân biệt các mục cùng thời điểm.
-5§Unit test chạy qua mapper thành công, nhưng một RPC luôn trả sai payload vì handler gắn nhầm trường trong results builder. Kiểm thử nào phát hiện lỗi đó trực tiếp?§Gọi handler qua client stub và assert các field của phản hồi§Chỉ test chuyển đổi input DTO thành command§Chỉ assert use case trả Ok§Chỉ so fixture schema không chạy qua handler§Lỗi nằm ở đường đi từ handler tới phản hồi. Test phải quan sát payload mà client nhận được.
`,
String.raw`
2§Deadline tổng 500 ms. Lần gọi đầu hết 350 ms, backoff kế tiếp 100 ms. Còn tối đa bao nhiêu cho lần gọi thứ hai, bỏ qua overhead?§50 ms§150 ms§400 ms§500 ms§Phải tính cả thời gian gọi và backoff vào budget tổng. 500 trừ 350 trừ 100 bằng 50 ms.
0§Thử đọc một fixture Rust tạo bằng reader C++. Kiểm tra đó cung cấp bằng chứng gì?§Hai phía đọc được dữ liệu wire của ca đã kiểm, chưa đo được hành vi mạng§Mọi timeout và retry đều đúng§Rust String và std::string có chung ABI§Mọi giá trị enum tương lai tự tương thích§Fixture giúp xác minh hợp đồng dữ liệu giữa các phiên bản hoặc ngôn ngữ.
`,
String.raw`
-8§Service đang shutdown và có một request đã vào xử lý. Trình tự nào khớp graceful shutdown có deadline?§Ngừng nhận mới, báo dừng hoặc drain, chờ trong giới hạn rồi xử lý task còn lại theo policy§Drop tài nguyên chung trước rồi mới báo worker§Tiếp tục nhận request vô hạn cho tới khi mọi worker tự thoát§Chờ task kết thúc vô hạn rồi mới đóng intake§Dừng intake kiểm soát công việc mới. Deadline giới hạn thời gian chờ phần đã nhận.
0§Giới hạn tên 4 byte UTF-8. Với "éé" và "ééé", kết quả kiểm độ dài lần lượt là gì?§Chấp nhận, từ chối§Chấp nhận, chấp nhận§Từ chối, chấp nhận§Từ chối, từ chối§Mỗi é chiếm hai byte. Hai ký tự đúng giới hạn, ba ký tự vượt giới hạn.
-6§Mã lỗi NOT_FOUND đã công khai. Một lỗi mới là ORDER_EXPIRED. Cách nào giữ hành vi của client cũ khi nâng phiên bản server?§Giữ nghĩa của NOT_FOUND, thêm ORDER_EXPIRED và quy định fallback cho client chưa nhận diện§Dùng NOT_FOUND cho cả hai ngay cả khi client hiểu là không có đơn§Đổi số của NOT_FOUND và cấp số cũ cho ORDER_EXPIRED§Dùng thông báo Debug của server làm mã lỗi§Client cũ có thể quyết định hành động dựa vào mã hiện có. Giữ mã và ngữ nghĩa cũ, quy định cách xử lý mã mới.
`
];

// Theory replacements and extra questions, keyed by the original section index.
for (const [section, block] of Object.entries({
  3: String.raw`
0§let a = [String::from("cam")]; let b = a; dùng a[0] sau đó có hợp lệ không?§Không, array có phần tử String nên không Copy§Có, mọi array đều Copy§Có, phép gán deep clone từng String§Không, vì array không cho truy cập bằng index§Array chỉ Copy khi kiểu phần tử Copy. Phép gán này move cả array.
`,
  8: String.raw`
0§let x: Result<u32, &str> = Err("bad"); x.or_else(|_| Ok::<u32, &str>(7)) cho gì?§Ok(7)§Err("bad")§Some(7)§Panic§or_else gọi closure trên Err và trả Result từ closure.
`,
  11: String.raw`
-1§Tại sao kiểu Vec<&'a str> trả từ hàm tìm kiếm có thể độc lập với lifetime của query?§Mỗi lát cắt mượn nội dung, query chỉ dùng để so sánh§Closure filter luôn clone query vào từng phần tử§Vec tự nâng mọi lifetime thành static§Mỗi phần tử mượn chung cả query và nội dung§Lifetime output mô tả dữ liệu được trỏ tới. Query có thể hết scope trước output.
`,
  12: String.raw`
0§Iterator của array [1, 2, 3] chạy .map(|n| n * 2).take(2).sum::<i32>(). Giá trị là gì?§6§12§3§4§take(2) giới hạn hai item đầu sau map, là 2 và 4.
`,
  14: String.raw`
0§Có thể gọi trực tiếp value.drop() để chạy destructor của một kiểu implement Drop không?§Không, dùng std::mem::drop(value) để tiêu thụ và hủy sớm§Có, nếu value là mut§Có, nếu gọi qua shared borrow§Không, mọi giá trị chỉ drop lúc process thoát§Rust cấm gọi Drop::drop tường minh. std::mem::drop nhận giá trị theo ownership.
`,
  15: String.raw`
0§Nếu T: Sync thì trait nào đúng cho &T theo định nghĩa?§&T: Send§&T: Send chỉ khi T: Copy§T bắt buộc Copy§T bắt buộc Default§Sync nghĩa là shared reference &T có thể được chuyển an toàn sang thread khác.
`,
  16: String.raw`
0§Hai future chạy qua tokio::join! trong cùng một task. Future thứ nhất chạy CPU lâu mà không yield. Điều gì có thể xảy ra?§Future thứ hai bị chậm poll trong thời gian đó§Runtime luôn chuyển future thứ hai sang thread khác§join! luôn cắt preemptive sau mỗi dòng Rust§Future thứ nhất tự động trả Err sau một khoảng thời gian cố định§Hai nhánh dùng cùng task. Nhánh giữ thread lâu có thể trì hoãn nhánh còn lại.
`,
  18: String.raw`
0§let [head, tail @ ..] = [1, 2, 3]; head và tail là gì?§1 và [2, 3]§1 và [1, 2, 3]§[1] và [2, 3]§[1, 2] và 3§Mẫu giữ phần tử đầu vào head và gắn phần còn lại vào tail.
`,
  19: String.raw`
0§Một iterator có associated type Item = String. next(&mut self) trả kiểu nào?§Option<String>§Option<&String> bắt buộc§String§Result<String, E>§Iterator::next dùng Option<Self::Item>. Item ở đây là giá trị sở hữu.
`,
  22: String.raw`
-7§let a = [1, 2, 3, 4]; let (l, r) = a.split_at(2); độ dài của hai slice là gì?§2 và 2§3 và 1§1 và 3§2 và 3§split_at(2) chia tại biên chỉ số 2, tạo a[..2] và a[2..].
0§Với let a = String::from("Rust"); let r = &a; let t = r;, sau đó dùng cả r và t được không?§Có, &String là shared reference có Copy§Không, vì r bị move khi gán t§Không, vì a bị clone ngầm§Chỉ khi a được khai báo mut§Phép gán copy reference. Hai reference cùng mượn String do a sở hữu.
`,
  23: String.raw`
-1§let e: Result<u8, &str> = Err("invalid"); e.map(|n| n + 1).map_err(str::len) cho giá trị gì?§Err(7)§Ok(7)§Err("invalid")§Ok(1)§map bỏ qua Err. map_err đổi lỗi văn bản thành độ dài 7 byte.
-2§Option<Option<u8>> đang là Some(None). Gọi flatten() cho gì?§None§Some(0)§Some(None)§Err(())§flatten bỏ một lớp Option. Some chứa None nên kết quả là None.
-4§Some(3).and_then(|n| if n % 2 == 0 { Some(n / 2) } else { None }) trả gì?§None§Some(1)§Some(3)§Some(None)§Closure được gọi với 3 và trả None. and_then trả trực tiếp Option từ closure.
-5§Cho enum State { Idle, Ready(String) }. Trong match &state { State::Ready(name) => …, State::Idle => … }, name có kiểu gì?§&String§String§&mut String§Option<String>§Match trên shared reference suy ra borrow của payload. Ownership vẫn thuộc state.
-7§Nếu error enum dùng #[from] cho một lỗi nguồn cụ thể, toán tử ? có thể tận dụng điều gì?§Phép chuyển From từ lỗi nguồn sang lỗi đích§Copy để bỏ bản gốc của lỗi§Deref để coi Err như Ok§Cơ chế khôi phục giá trị mặc định§From cung cấp phép chuyển cần khi lan truyền Err tương thích.
-8§let x: Result<u32, &str> = Ok(4); x.ok() trả kiểu và giá trị nào?§Option<u32>, Some(4)§Option<Result<u32, &str>>, Some(Ok(4))§Result<u32, &str>, Ok(4)§Option<&str>, None§ok() chuyển Ok(T) thành Some(T) và biến Err thành None.
0§let e = Err::<u8, _>("oops"); e.map_err(str::len).unwrap_or(9) trả gì?§9§4§Err(4)§Panic§map_err cho Err(4). unwrap_or lấy fallback 9 vì giá trị vẫn ở nhánh Err.
`,
  24: String.raw`
-1§fn length(s: &str) -> usize { s.len() } nhận &String ở chỗ gọi nhờ cơ chế nào?§Deref coercion từ &String sang &str§Move String vào tham số§Copy tất cả byte sang heap mới§Suy ra s phải có lifetime static§String deref tới str. Compiler có thể điều chỉnh shared borrow sang kiểu tham số.
-4§fn prefix(s: &str) -> &str { &s[..0] } có cần ghi lifetime tường minh không?§Không, lifetime đầu ra được gắn với lifetime input duy nhất§Có, vì kết quả là một slice khác s§Có, vì chỉ slice có lifetime static mới trả được§Không, vì kết quả tự sở hữu dữ liệu§Với một lifetime input, elision dùng lifetime đó cho output reference.
-7§Vì sao f64 có PartialEq nhưng không có Eq?§NaN không bằng chính nó, vi phạm tính phản xạ§Vì f64 có kích thước phụ thuộc máy§Vì f64 không có toán tử ==§Vì mọi kiểu có PartialEq đều bị cấm implement Eq§Eq đòi tính phản xạ. NaN là phản ví dụ.
-8§#[derive(PartialEq, Eq, Hash)] cho struct Key(u32, u32). Hai Key cùng field thứ nhất nhưng khác field thứ hai có bằng nhau không?§Không, derive so sánh cả hai field§Có, chỉ field đầu được so sánh§Có, nếu chúng có thể bị trùng hash§Tùy thứ tự chèn vào HashMap§PartialEq được derive theo cả hai field. Hash trùng không tự làm hai khóa bằng nhau.
0§Test trả Result<(), E> thấy Err(e), nhưng không panic. Test runner ghi kết quả gì?§Thất bại§Thành công vì không panic§Bỏ qua mặc định§Chỉ thất bại nếu có should_panic§Result từ test hỗ trợ báo thất bại trực tiếp bằng Err.
`,
  25: String.raw`
-4§tokio::spawn(async { 5u32 }) trả một JoinHandle. Khi await handle và task hoàn tất thành công, kết quả là gì?§Ok(5)§5§Some(5)§Ok(Ok(5))§Await JoinHandle cho Result<T, JoinError>. Output của thân task ở đây là u32.
-8§Một runtime async chỉ dùng một thread. Hai future I/O được poll xen kẽ trên thread đó. Mô tả nào đúng?§Có concurrency, không cần parallelism CPU§Có parallelism CPU vì có hai future§Mỗi future bắt buộc chiếm một OS thread§Future thứ hai chỉ có thể được poll sau khi cái đầu hoàn tất§Concurrency cho phép công việc tiến triển xen kẽ. Parallelism đòi thực thi đồng thời.
0§Sau khi future trả Poll::Pending, waker có vai trò gì?§Báo executor lên lịch poll lại khi có thể tiến triển§Đánh dấu future đã hoàn tất§Chuyển Output thành Option§Bắt caller chặn thread cho đến lần poll tiếp§Pending diễn tả trạng thái chưa sẵn sàng. Waker là cách đưa task trở lại lịch chạy.
`,
  26: String.raw`
-3§Vì sao hai ứng dụng Rust và C++ có thể đọc cùng message Cap’n Proto dù kiểu struct trong bộ nhớ khác nhau?§Cả hai giải mã theo cùng schema và định dạng wire§Rust và C++ bắt buộc có cùng layout struct§Schema chỉ dùng để đặt tên còn message dùng layout Rust§Hai phía chia sẻ địa chỉ struct qua mạng§Interop dựa vào hợp đồng wire và schema. Kiểu của mỗi ngôn ngữ cung cấp cách truy cập riêng.
-5§Một reader mượn dữ liệu từ buffer. Giá trị nào có thể giữ nội dung text sau khi buffer bị drop?§String sở hữu bản sao của text§&str trỏ vào buffer cũ§&String trỏ vào owner đã drop§Reader giữ shared reference vào buffer cũ§Sở hữu dữ liệu khi cần dùng vượt quá lifetime của buffer.
-7§Một field số đã công bố có default 10. Reader mới đổi default thành 20. Với một message cũ không chứa field, reader mới diễn giải thành gì?§20, theo default trong schema mới§10, vì message luôn chứa schema cũ§Lỗi, vì default không thuộc schema§0, vì field thiếu luôn đọc ra 0§Field vắng được đọc theo default của schema reader đang dùng. Đổi default có thể đổi nghĩa dữ liệu cũ.
`,
  27: String.raw`
-1§Một lời gọi RPC gửi gì qua mạng để server nhận biết thao tác?§Định danh phương thức cùng tham số mã hóa theo giao thức§Địa chỉ con trỏ tới hàm Rust ở client§Mã nguồn Rust của caller§Hàm main và toàn bộ biến local của client§RPC gửi dữ liệu lời gọi theo giao thức. Địa chỉ bộ nhớ chỉ có ý nghĩa trong tiến trình chứa nó.
-2§Vì sao đổi đơn vị quantity từ chiếc sang hộp có thể phá tương thích dù kiểu vẫn là UInt32?§Reader cũ hiểu cùng số theo nghĩa cũ§Ordinal tự tăng khi đổi đơn vị§UInt32 tự ghi kèm đơn vị lúc encode§Thay đổi đơn vị luôn gây lỗi parse§Hai phía có thể đọc cùng bytes và hiểu khác nhau. Tương thích wire và tương thích ngữ nghĩa cần được kiểm riêng.
-5§Cho kết quả Result<Option<u64>, Timeout>. Ok(None) biểu thị gì?§Lời gọi hoàn tất nhưng không có giá trị§Lời gọi vượt deadline§Lời gọi thành công với giá trị 0§Lời gọi hoàn tất nhưng gây panic§Ok ngoài cho biết thao tác hoàn tất. None trong biểu thị vắng dữ liệu.
-7§Một phiên bản schema đổi ordinal của method đã công bố. Vì sao client cũ có thể gọi sai?§Ordinal là một phần định danh method trên wire§Client chọn method bằng tên file Rust§Ordinal chỉ dùng để format schema§Mọi method có parameter giống nhau đều tương đương§Phiên bản cũ gửi ordinal theo schema cũ. Thay đổi số hiệu đã công bố có thể làm server hiểu là thao tác khác.
`,
  28: String.raw`
-1§Idempotency của một thao tác tạo có nghĩa gì khi lặp cùng request hợp lệ theo hợp đồng?§Gửi lại cùng ý định không tạo thêm side effect tương đương lần đầu§Mỗi lần gọi phải tạo một record mới§Server bắt buộc trả cùng status ngay cả khi hợp đồng không quy định§Client có thể đổi payload tùy ý mà vẫn là cùng thao tác§Hợp đồng thường dùng idempotency key và kiểm payload để nhận ra cùng một ý định.
-4§Client timeout sau khi request đã rời máy. Điều gì suy ra được về side effect ở server?§Chưa thể kết luận server đã thực hiện hay chưa§Server chắc chắn rollback§Server chắc chắn chưa nhận request§Server chắc chắn đã commit§Timeout là quan sát của client. Server có thể còn xử lý hoặc đã hoàn tất.
-5§Hai hệ thống dùng chung schema nhưng một bên hiểu giá là đồng và bên kia hiểu là xu. Tương thích nào thất bại?§Tương thích ngữ nghĩa§Tương thích cú pháp chỉ vì tên crate khác§Tương thích compiler bắt buộc phải thấy lỗi kiểu§Không có vấn đề vì cùng kiểu số§Hai bên đọc được số nhưng gán nghĩa khác nhau. Đơn vị cần thuộc hợp đồng.
-8§Một lỗi cho biết input sai định dạng. Nếu giữ nguyên input và điều kiện, retry thường đem lại gì?§Lặp lại lỗi validation§Chắc chắn thành công sau backoff§Tự đổi payload thành hợp lệ§Bắt buộc làm server rollback request khác§Retry phù hợp với lỗi tạm thời. Lỗi validation cần sửa nguyên nhân.
`,
  29: String.raw`
-7§Trong graceful shutdown, drain request đã nhận nghĩa là gì?§Cho công việc đang xử lý hoặc đã vào queue hoàn tất theo hợp đồng và giới hạn chờ§Tiếp tục nhận request mới đến deadline§Drop ngay mọi task và dữ liệu dùng chung§Đợi vô hạn vì shutdown luôn phải hoàn tất mọi việc§Drain tách công việc đang giữ khỏi intake mới. Deadline giới hạn thời gian chờ.
0§Chuỗi "éa" có đúng 3 byte. Nếu hợp đồng nhận từ 1 đến 3 byte, chuỗi này ở trường hợp nào?§Hợp lệ và nằm đúng biên trên§Không hợp lệ vì é ngoài ASCII§Vượt giới hạn vì String có metadata§Không hợp lệ vì chỉ có hai scalar§Giới hạn đếm byte payload UTF-8, không đếm số scalar hoặc phần quản lý của String.
`,
})) {
  choiceRevisions[section] = choiceRevisions[section].trimEnd() + "\n" + block.trimStart();
}
