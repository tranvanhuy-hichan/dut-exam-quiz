/* Công nghệ web: bổ sung câu cho các chủ đề còn ít câu (Internet/Client-Server/HTTP, PHP-MySQL-Session-Cookie, JDBC) — id 501+.
   Đáp án đúng đứng đầu trong dữ liệu, được xáo vị trí cố định theo id. */
(function () {
  // [chủ đề, câu hỏi, [đáp án], [chỉ số đúng], giải thích]
  const N = [
    // ---- Internet, Client/Server & HTTP (21 câu)
    ['cs', 'HTTP là giao thức "không trạng thái" (stateless) nghĩa là gì?', ['Server không tự nhớ người dùng giữa các request, cần Session/Cookie để nhớ', 'Server luôn nhớ mọi request trước đó', 'Giao thức không cần kết nối mạng', 'Chỉ truyền được dữ liệu dạng văn bản'], [0], 'Mỗi request HTTP độc lập; muốn duy trì trạng thái phải dùng Session hoặc Cookie.'],
    ['cs', 'HTTPS chạy ngầm định ở cổng nào?', ['443', '80', '21', '8080'], [0], 'HTTP cổng 80, HTTPS cổng 443.'],
    ['cs', 'Mã trạng thái HTTP 404 có nghĩa là gì?', ['Không tìm thấy tài nguyên', 'Yêu cầu thành công', 'Lỗi bên trong server', 'Chuyển hướng vĩnh viễn'], [0], '404 Not Found: tài nguyên yêu cầu không tồn tại.'],
    ['cs', 'Mã trạng thái HTTP 200 có nghĩa là gì?', ['OK – yêu cầu được xử lý thành công', 'Không tìm thấy trang', 'Server bị lỗi', 'Cần đăng nhập'], [0], '200 OK là mã thành công.'],
    ['cs', 'Mã trạng thái HTTP 500 thường báo điều gì?', ['Lỗi nội bộ phía server', 'Không tìm thấy trang', 'Chuyển hướng tạm thời', 'Yêu cầu thành công'], [0], '5xx là nhóm lỗi phía server.'],
    ['cs', 'Mã trạng thái 301 và 302 thuộc nhóm nào?', ['Chuyển hướng (redirect)', 'Thành công', 'Lỗi client', 'Lỗi server'], [0], '3xx là nhóm chuyển hướng.'],
    ['cs', 'Phương thức HTTP nào gửi tham số hiển thị ngay trên URL?', ['GET', 'POST', 'PUT', 'DELETE'], [0], 'GET đặt tham số ở query string trên URL, còn POST đặt trong body.'],
    ['cs', 'Phương thức HTTP nào gửi dữ liệu trong phần thân (body) của request, không hiện trên URL?', ['POST', 'GET', 'HEAD', 'TRACE'], [0], 'POST phù hợp với dữ liệu lớn hoặc nhạy cảm như mật khẩu.'],
    ['cs', 'Trong URL http://www.abc.com:8080/shop/index.php?id=5#top, phần "id=5" là gì?', ['Chuỗi truy vấn (query string)', 'Tên miền', 'Fragment', 'Giao thức'], [0], 'Query string đứng sau dấu ?; fragment đứng sau dấu #.'],
    ['cs', 'Trong URL http://www.abc.com:8080/shop/index.php, "8080" là gì?', ['Số cổng (port)', 'Mã trạng thái', 'Phiên bản HTTP', 'Số thứ tự trang'], [0], 'Cổng được viết sau tên miền, ngăn cách bằng dấu hai chấm.'],
    ['cs', 'Ba lớp xử lý của mô hình Client/Server gồm những lớp nào? (Chọn 3 đáp án đúng)', ['Presentation (giao diện)', 'Application Logic (nghiệp vụ)', 'Data Management (dữ liệu)', 'Network Cable (đường truyền)'], [0, 1, 2], 'Ba lớp: Presentation, Application Logic và Data Management.'],
    ['cs', 'Lớp Presentation trong mô hình Client/Server đảm nhiệm việc gì?', ['Hiển thị giao diện và nhận thao tác của người dùng', 'Xử lý quy tắc nghiệp vụ', 'Lưu trữ và truy vấn dữ liệu', 'Định tuyến gói tin'], [0], 'Presentation là lớp giao diện.'],
    ['cs', 'Lớp Data Management trong mô hình Client/Server đảm nhiệm việc gì?', ['Lưu trữ và quản lý dữ liệu', 'Hiển thị giao diện', 'Điều khiển chuột và bàn phím', 'Biên dịch mã nguồn'], [0], 'Data Management quản lý dữ liệu, thường là hệ quản trị CSDL.'],
    ['cs', 'Trang web tĩnh khác trang web động ở điểm nào?', ['Trang tĩnh là file có sẵn được gửi nguyên vẹn, trang động do server sinh ra khi có request', 'Trang tĩnh luôn có hiệu ứng động', 'Trang động chỉ chạy trên máy khách', 'Không có khác biệt'], [0], 'Trang động được xử lý (PHP, JSP, ASP…) trên server rồi mới trả về HTML.'],
    ['cs', 'Ngôn ngữ nào sau đây dùng để lập trình trang web động phía server? (Chọn 2 đáp án đúng)', ['PHP', 'JSP', 'CSS', 'HTML'], [0, 1], 'CSS và HTML là ngôn ngữ trình bày/đánh dấu, không phải ngôn ngữ xử lý trên server.'],
    ['cs', 'Trình duyệt web đóng vai trò gì trong mô hình Client/Server?', ['Client gửi request và hiển thị kết quả', 'Server lưu trữ CSDL', 'Bộ định tuyến', 'Máy chủ DNS'], [0], 'Trình duyệt là phần mềm client.'],
    ['cs', 'Dịch vụ DNS dùng để làm gì?', ['Chuyển tên miền thành địa chỉ IP', 'Gửi thư điện tử', 'Truyền file', 'Mã hoá dữ liệu'], [0], 'DNS phân giải tên miền sang địa chỉ IP.'],
    ['cs', 'Giao thức nào thường dùng để truyền file giữa client và server, cổng ngầm định 21?', ['FTP', 'SMTP', 'Telnet', 'POP3'], [0], 'FTP (File Transfer Protocol) dùng cổng 21.'],
    ['cs', 'Địa chỉ nào cho biết vị trí của một máy trên mạng Internet?', ['Địa chỉ IP', 'Địa chỉ email', 'Mã trạng thái HTTP', 'Tên file'], [0], 'Mỗi máy trên mạng có một địa chỉ IP.'],
    ['cs', 'URL là viết tắt của cụm từ nào?', ['Uniform Resource Locator', 'Universal Radio Link', 'Uniform Request Layer', 'User Resource List'], [0], 'URL: Uniform Resource Locator.'],
    ['cs', 'World Wide Web (WWW) và Internet quan hệ với nhau như thế nào?', ['Web là một dịch vụ chạy trên nền Internet', 'Web và Internet là một', 'Internet là một dịch vụ của Web', 'Web không cần Internet'], [0], 'Internet là hạ tầng mạng; Web chỉ là một dịch vụ trên đó.'],

    // ---- PHP, MySQL, Session & Cookie (19 câu)
    ['db', 'Hàm nào phải được gọi trước mọi output để bắt đầu sử dụng session trong PHP?', ['session_start()', 'start_session()', 'session_begin()', 'new_session()'], [0], 'session_start() phải đặt trước mọi nội dung xuất ra trình duyệt.'],
    ['db', 'Hàm nào huỷ toàn bộ session hiện tại trong PHP?', ['session_destroy()', 'session_end()', 'unset_all()', 'session_close_all()'], [0], 'session_destroy() huỷ dữ liệu session.'],
    ['db', 'Session trong PHP lưu dữ liệu ở đâu?', ['Phía server', 'Phía trình duyệt', 'Trong thẻ HTML', 'Trong file CSS'], [0], 'Session lưu trên server; trình duyệt chỉ giữ mã định danh phiên.'],
    ['db', 'Cookie lưu dữ liệu ở đâu?', ['Phía trình duyệt của người dùng', 'Phía server', 'Trong CSDL MySQL', 'Trong file PHP'], [0], 'Cookie lưu ở máy khách.'],
    ['db', 'Hàm nào dùng để tạo cookie trong PHP?', ['setcookie()', 'create_cookie()', 'cookie_set()', 'new_cookie()'], [0], 'setcookie(tên, giá trị, thời hạn).'],
    ['db', 'Đọc giá trị của một cookie trong PHP bằng cách nào?', ['$_COOKIE["tên"]', '$_SESSION["tên"]', '$_GET["tên"]', '$_FILES["tên"]'], [0], 'Mảng siêu toàn cục $_COOKIE chứa các cookie gửi kèm request.'],
    ['db', 'Biến siêu toàn cục nào chứa dữ liệu gửi bằng phương thức POST?', ['$_POST', '$_GET', '$_COOKIE', '$_SERVER'], [0], '$_POST chứa dữ liệu trong body của request POST.'],
    ['db', 'Biến siêu toàn cục nào chứa dữ liệu gửi qua URL (query string)?', ['$_GET', '$_POST', '$_SESSION', '$_FILES'], [0], '$_GET chứa tham số trên URL.'],
    ['db', 'Hàm nào dùng để kiểm tra một biến đã được khai báo và khác null?', ['isset()', 'is_var()', 'exists()', 'defined_var()'], [0], 'isset() thường dùng để kiểm tra dữ liệu form trước khi dùng.'],
    ['db', 'Hàm nào mở kết nối đến MySQL trong PHP (kiểu thủ tục)?', ['mysqli_connect()', 'mysql_open_db()', 'connect_mysql()', 'db_connect()'], [0], 'mysqli_connect(host, user, pass, db).'],
    ['db', 'Hàm nào gửi câu lệnh SQL tới MySQL trong PHP (mysqli)?', ['mysqli_query()', 'mysqli_send()', 'mysqli_run()', 'mysqli_exec_sql()'], [0], 'mysqli_query($conn, $sql).'],
    ['db', 'Hàm nào lấy một dòng kết quả dưới dạng mảng kết hợp (tên cột là khoá)?', ['mysqli_fetch_assoc()', 'mysqli_get_row()', 'mysqli_next()', 'mysqli_read_array()'], [0], 'mysqli_fetch_assoc trả về mảng kết hợp, hết dòng thì trả về null.'],
    ['db', 'Hàm nào đóng kết nối MySQL?', ['mysqli_close()', 'mysqli_end()', 'mysqli_stop()', 'mysqli_exit()'], [0], 'mysqli_close($conn).'],
    ['db', 'Câu lệnh SQL nào dùng để thêm một dòng mới vào bảng?', ['INSERT INTO', 'ADD ROW', 'UPDATE', 'CREATE ROW'], [0], 'INSERT INTO bảng (cột…) VALUES (giá trị…).'],
    ['db', 'Câu lệnh SQL nào dùng để sửa dữ liệu đã có?', ['UPDATE … SET … WHERE …', 'MODIFY … WHERE …', 'ALTER ROW …', 'CHANGE … WHERE …'], [0], 'Nhớ có WHERE, nếu không sẽ sửa toàn bộ bảng.'],
    ['db', 'Câu lệnh DELETE FROM user; (không có WHERE) sẽ làm gì?', ['Xoá toàn bộ dòng trong bảng user', 'Xoá một dòng đầu tiên', 'Báo lỗi cú pháp', 'Xoá bảng user khỏi CSDL'], [0], 'Không có WHERE thì xoá mọi dòng, nhưng bảng vẫn còn (khác DROP TABLE).'],
    ['db', 'Biện pháp nào giúp chống tấn công SQL injection?', ['Dùng prepared statement', 'Nối chuỗi trực tiếp dữ liệu người dùng vào SQL', 'Dùng phương thức GET cho mọi form', 'Tắt kiểm tra dữ liệu'], [0], 'Prepared statement tách câu lệnh SQL khỏi dữ liệu.'],
    ['db', 'Hàm header("Location: ...") trong PHP dùng để làm gì và cần lưu ý gì?', ['Chuyển hướng trang, phải gọi trước khi có output', 'Tạo cookie, gọi ở cuối trang', 'Đóng kết nối CSDL', 'Khởi tạo session'], [0], 'Gọi header() sau khi đã có output sẽ gây lỗi "headers already sent".'],
    ['db', 'Để form có thể upload file, thuộc tính enctype của form phải có giá trị nào?', ['multipart/form-data', 'text/plain', 'application/json', 'text/html'], [0], 'File upload cũng cần method="post"; file nhận qua $_FILES.'],

    // ---- JDBC, Connection Pool & Web Server (4 câu)
    ['jdbc', 'Phương thức nào của Statement trả về một đối tượng ResultSet?', ['executeQuery()', 'executeUpdate()', 'execute_all()', 'getResult()'], [0], 'executeQuery dùng cho SELECT; executeUpdate cho INSERT/UPDATE/DELETE.'],
    ['jdbc', 'PreparedStatement khác Statement ở điểm nào?', ['Câu lệnh SQL được biên dịch trước, có thể truyền tham số', 'Chỉ dùng được với SELECT', 'Không cần Connection', 'Dùng cho thủ tục lưu sẵn'], [0], 'Thủ tục lưu sẵn (stored procedure) dùng CallableStatement.'],
    ['jdbc', 'Đối tượng nào dùng để gọi thủ tục lưu sẵn (stored procedure) trong JDBC?', ['CallableStatement', 'PreparedStatement', 'ResultSet', 'DriverManager'], [0], 'CallableStatement dành cho stored procedure.'],
    ['jdbc', 'Lớp nào cung cấp phương thức getConnection(url, user, password) để tạo kết nối?', ['DriverManager', 'ResultSet', 'Statement', 'HttpSession'], [0], 'DriverManager.getConnection(url, username, password).']
  ];

  /* Xáo vị trí đáp án theo id (cố định, không đổi giữa các lần tải). */
  const shuffle = (n, seed) => { const a = [...Array(n).keys()]; let s = seed * 9301 + 49297; for (let i = n - 1; i > 0; i--) { s = (s * 9301 + 49297) % 233280; const j = Math.floor(s / 233280 * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const K = 'abcdef', start = 501;
  window.REVIEW_Q = window.REVIEW_Q || [];
  N.forEach(([topic, q, opts, ans, ex], i) => {
    const id = start + i, p = shuffle(opts.length, id);
    window.REVIEW_Q.push({ id, q, ex, opts: p.map((o, j) => ({ k: K[j], t: opts[o] })), ans: p.map((o, j) => ans.includes(o) ? K[j] : null).filter(Boolean), multi: ans.length > 1, topic, rv: 1 });
  });
})();
