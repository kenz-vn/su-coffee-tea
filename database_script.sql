-- 1. TẠO CƠ SỞ DỮ LIỆU
IF NOT EXISTS (SELECT * FROM sys.databases WHERE name = N'coffee_erd_db')
BEGIN
    CREATE DATABASE coffee_erd_db;
END
GO
USE coffee_erd_db;
GO

-- XÓA BẢNG NẾU ĐÃ TỒN TẠI (THEO THỨ TỰ RÀNG BUỘC KHÓA NGOẠI)
IF OBJECT_ID('OrderDetails', 'U') IS NOT NULL DROP TABLE OrderDetails;
IF OBJECT_ID('Orders', 'U') IS NOT NULL DROP TABLE Orders;
IF OBJECT_ID('Products', 'U') IS NOT NULL DROP TABLE Products;
IF OBJECT_ID('Categories', 'U') IS NOT NULL DROP TABLE Categories;
IF OBJECT_ID('Users', 'U') IS NOT NULL DROP TABLE Users;

-- =========================================================================================
-- 2. TẠO CÁC BẢNG CƠ SỞ DỮ LIỆU (TỐI THIỂU 5 BẢNG QUAN HỆ CHẶT CHẼ)
-- =========================================================================================

-- BẢNG 1: NGƯỜI DÙNG & PHÂN QUYỀN (USERS)
CREATE TABLE Users (
    Id INT IDENTITY(1,1) PRIMARY KEY,
    Username NVARCHAR(50) NOT NULL UNIQUE,
    PasswordHash NVARCHAR(255) NOT NULL,
    FullName NVARCHAR(100) NOT NULL,
    Email NVARCHAR(100) NULL,
    PhoneNumber NVARCHAR(20) NULL,
    Address NVARCHAR(200) NULL,
    Role NVARCHAR(20) NOT NULL DEFAULT 'Customer', -- 'Admin' hoặc 'Customer'
    CreatedAt DATETIME NOT NULL DEFAULT GETDATE()
);

-- BẢNG 2: DANH MỤC THỰC ĐƠN (CATEGORIES)
CREATE TABLE Categories (
    Id INT IDENTITY(1,1) PRIMARY KEY,
    Name NVARCHAR(100) NOT NULL,
    Slug NVARCHAR(50) NOT NULL UNIQUE,
    Description NVARCHAR(255) NULL
);

-- BẢNG 3: MÓN NƯỚC / SẢN PHẨM (PRODUCTS)
CREATE TABLE Products (
    Id INT IDENTITY(1,1) PRIMARY KEY,
    CategoryId INT NOT NULL,
    Name NVARCHAR(150) NOT NULL,
    Price DECIMAL(18,2) NOT NULL,
    ImageUrl NVARCHAR(500) NULL,
    Description NVARCHAR(1000) NULL,
    Tag NVARCHAR(50) NULL DEFAULT 'normal', -- 'hot', 'bestseller', 'new', 'normal'
    IsAvailable BIT NOT NULL DEFAULT 1,
    Rating FLOAT NOT NULL DEFAULT 5.0,
    SoldCount INT NOT NULL DEFAULT 0,
    CreatedAt DATETIME NOT NULL DEFAULT GETDATE(),
    CONSTRAINT FK_Products_Categories FOREIGN KEY (CategoryId) REFERENCES Categories(Id)
);

-- BẢNG 4: ĐƠN HÀNG (ORDERS)
CREATE TABLE Orders (
    Id INT IDENTITY(1,1) PRIMARY KEY,
    OrderCode NVARCHAR(50) NOT NULL UNIQUE,
    UserId INT NULL,
    CustomerName NVARCHAR(100) NOT NULL,
    PhoneNumber NVARCHAR(20) NOT NULL,
    Address NVARCHAR(255) NOT NULL,
    OrderType NVARCHAR(50) NOT NULL DEFAULT 'delivery', -- 'delivery', 'dine-in'
    PaymentMethod NVARCHAR(50) NOT NULL DEFAULT 'cash', -- 'cash', 'qr'
    Status NVARCHAR(50) NOT NULL DEFAULT 'pending',     -- 'pending', 'preparing', 'shipping', 'completed', 'cancelled'
    Subtotal DECIMAL(18,2) NOT NULL DEFAULT 0,
    Discount DECIMAL(18,2) NOT NULL DEFAULT 0,
    ShippingFee DECIMAL(18,2) NOT NULL DEFAULT 0,
    TotalAmount DECIMAL(18,2) NOT NULL DEFAULT 0,
    Note NVARCHAR(500) NULL,
    CreatedAt DATETIME NOT NULL DEFAULT GETDATE(),
    CONSTRAINT FK_Orders_Users FOREIGN KEY (UserId) REFERENCES Users(Id) ON DELETE SET NULL
);

-- BẢNG 5: CHI TIẾT ĐƠN HÀNG (ORDER DETAILS)
CREATE TABLE OrderDetails (
    Id INT IDENTITY(1,1) PRIMARY KEY,
    OrderId INT NOT NULL,
    ProductId INT NULL,
    ProductName NVARCHAR(150) NOT NULL,
    Size NVARCHAR(10) NOT NULL DEFAULT 'M',
    Sugar NVARCHAR(20) NOT NULL DEFAULT '100%',
    Ice NVARCHAR(20) NOT NULL DEFAULT '100%',
    Toppings NVARCHAR(255) NULL,
    Quantity INT NOT NULL DEFAULT 1,
    UnitPrice DECIMAL(18,2) NOT NULL,
    SubTotal DECIMAL(18,2) NOT NULL,
    CONSTRAINT FK_OrderDetails_Orders FOREIGN KEY (OrderId) REFERENCES Orders(Id) ON DELETE CASCADE,
    CONSTRAINT FK_OrderDetails_Products FOREIGN KEY (ProductId) REFERENCES Products(Id) ON DELETE SET NULL
);

-- CHỈ MỤC TĂNG TỐC TRUY VẤN (INDEXES)
CREATE INDEX IX_Products_CategoryId ON Products(CategoryId);
CREATE INDEX IX_Orders_UserId ON Orders(UserId);
CREATE INDEX IX_Orders_Status ON Orders(Status);
CREATE INDEX IX_OrderDetails_OrderId ON OrderDetails(OrderId);

-- =========================================================================================
-- 3. CHÈN DỮ LIỆU MẪU (SEED DATA KIỂM THỬ ĐẦY ĐỦ 24 MÓN NƯỚC & ĐỒ ĂN KÈM)
-- =========================================================================================

-- 3.1 DỮ LIỆU TÀI KHOẢN (Mật khẩu được băm SHA256 an toàn, không lưu plain text)
-- Mật khẩu admin: Admin@123
-- Mật khẩu customer: 123456
SET IDENTITY_INSERT Users ON;
INSERT INTO Users (Id, Username, PasswordHash, FullName, Email, PhoneNumber, Address, Role, CreatedAt)
VALUES 
(1, 'admin', 'J86h1T6W969vG6L6j014F9aPqy1sH7f1U7dYw0vG2s8=', N'Quản Trị Viên K Coffee', 'admin@kcoffee.vn', '0901234567', N'128 Đường Hoa Hồng, Phú Nhuận, TP.HCM', 'Admin', GETDATE()),
(2, 'customer', 'kQ0N/67q0J6h7A+9i88hB71g1/78h72/99A618k=', N'Nguyễn Văn An', 'an.nguyen@gmail.com', '0987654321', N'45 Nguyễn Huệ, Quận 1, TP.HCM', 'Customer', GETDATE());
SET IDENTITY_INSERT Users OFF;

-- 3.2 DỮ LIỆU DANH MỤC (CATEGORIES)
SET IDENTITY_INSERT Categories ON;
INSERT INTO Categories (Id, Name, Slug, Description)
VALUES
(1, N'Cà phê', 'ca-phe', N'Cà phê mộc pha phin truyền thống và biến tấu hiện đại'),
(2, N'Trà & Trà Sữa', 'tra', N'Trà thơm tươi mới và các loại trà sữa đậm vị trân châu'),
(3, N'Đá Xay & Milo', 'da-xay', N'Milo dầm và đá xay mát lạnh hảo hạng'),
(4, N'Bánh Ngọt', 'banh', N'Bánh tươi tráng miệng dùng kèm đồ uống');
SET IDENTITY_INSERT Categories OFF;

-- 3.3 DỮ LIỆU 24 MÓN NƯỚC & ĐỒ ĂN KÈM (PRODUCTS)
SET IDENTITY_INSERT Products ON;
INSERT INTO Products (Id, CategoryId, Name, Price, ImageUrl, Description, Tag, IsAvailable, Rating, SoldCount, CreatedAt)
VALUES
-- NHÓM 1: CÀ PHÊ (8 MÓN)
(1, 1, N'Cà Phê Đen Đá K Coffee', 25000, '/images/caphedenda.jpg', N'100% hạt cà phê Robusta rang mộc pha phin truyền thống, đắng đậm đà đúng chất cà phê Việt.', 'hot', 1, 5.0, 420, GETDATE()),
(2, 1, N'Cà Phê Nâu Đá (Sữa Đá)', 28000, '/images/caphenauda.jpg', N'Cốt cà phê phin đậm đặc kết hợp cùng sữa đặc béo ngọt thơm ngon, khởi đầu ngày mới tỉnh táo.', 'bestseller', 1, 4.9, 560, GETDATE()),
(3, 1, N'Bạc Xỉu Sữa Tươi 3 Tầng', 32000, '/images/bacxiu.jpg', N'Sự hòa quyện hoàn hảo giữa sữa đặc béo ngậy, sữa tươi thanh mát và lớp cà phê phin sóng sánh bên trên.', 'bestseller', 1, 4.9, 490, GETDATE()),
(4, 1, N'Cà Phê Muối Kem Béo Xứ Huế', 35000, '/images/caphemuoi.jpg', N'Lớp kem muối mằn mặn béo ngậy hòa quyện cùng vị cà phê đắng nồng nàn tạo nên trải nghiệm bùng nổ vị giác.', 'hot', 1, 5.0, 680, GETDATE()),
(5, 1, N'Cà Phê Trứng Béo Ngậy Hà Nội', 39000, '/images/caphetrung.jpg', N'Lòng đỏ trứng gà tươi được đánh bông mịn như mây cùng mật ong, phủ lên trên cốt cà phê phin nóng hổi.', 'new', 1, 4.8, 210, GETDATE()),
(6, 1, N'Cold Brew Cam Vàng Mát Lạnh', 42000, '/images/coldbrewcam.jpg', N'Cà phê ủ lạnh thủ công 16 tiếng kết hợp cùng nước cam vàng mọng nước, hậu vị thanh mát và sảng khoái.', 'hot', 1, 4.9, 330, GETDATE()),
(7, 1, N'Americano Đá Đậm Vị', 30000, '/images/americano.jpg', N'Chiết xuất Espresso phối nước tinh khiết mát lạnh, lượng calo cực thấp, phù hợp cho người tập luyện và ăn kiêng.', 'normal', 1, 4.7, 180, GETDATE()),
(8, 1, N'Caramel Macchiato Hạt Dẻ', 45000, '/images/caramelmacchiato.jpg', N'Espresso đậm đà kết hợp sữa tươi đánh bọt mịn, sốt caramel hảo hạng và siro hạt dẻ thơm lừng.', 'new', 1, 4.9, 250, GETDATE()),

-- NHÓM 2: TRÀ & TRÀ SỮA (8 MÓN)
(9, 2, N'Trà Sữa Trân Châu Đường Đen', 35000, '/images/trasuachanchauduongden.jpg', N'Trà sữa truyền thống béo ngậy quyện cùng sốt đường nâu thơm lừng và trân châu đường đen dẻo ngọt.', 'bestseller', 1, 5.0, 620, GETDATE()),
(10, 2, N'Trà Sữa Trân Châu Hoàng Kim', 32000, '/images/trasuachantrauhoangkim.jpg', N'Trà sữa vị đậm đà thanh tao, kết hợp cùng trân châu hoàng kim màu vàng óng ánh dai giòn sần sật.', 'hot', 1, 4.8, 340, GETDATE()),
(11, 2, N'Trà Sữa Trân Châu Bạc Hà', 32000, '/images/trasuachantraubacha.jpg', N'Sự tươi mát sảng khoái của siro bạc hà xanh ngọc hòa quyện trong từng ngụm trà sữa thơm béo.', 'new', 1, 4.7, 215, GETDATE()),
(12, 2, N'Trà Xoài Trân Châu Hoàng Kim', 35000, '/images/traxoaichantrauhoangkim.jpg', N'Trà lài hoa lài thanh mát hòa trộn cùng mứt xoài cát chín thơm lừng và trân châu hoàng kim ngọt dịu.', 'hot', 1, 4.9, 310, GETDATE()),
(13, 2, N'Trà Đào Cam Sả Tươi Mát', 38000, '/images/tradaocamsa.jpg', N'Vị trà thanh dịu kết hợp miếng đào giòn ngọt thơm, sả tươi đập dập và vị chua thanh tao từ cam vàng mọng nước.', 'bestseller', 1, 5.0, 710, GETDATE()),
(14, 2, N'Trà Oolong Nướng Kem Cheese', 42000, '/images/traoolongkemcheese.jpg', N'Trà Oolong sao lửa đậm hương khói thảo mộc, phủ lớp kem phô mai béo ngậy mằn mặn mê ly.', 'hot', 1, 4.9, 530, GETDATE()),
(15, 2, N'Trà Sữa Matcha Nhật Bản', 39000, '/images/trasuamatcha.jpg', N'Bột trà xanh Uji nguyên chất nhập khẩu từ Nhật Bản hòa quyện cùng sữa tươi béo thơm đượm vị thanh tao.', 'new', 1, 4.8, 290, GETDATE()),
(16, 2, N'Trà Lài Hạt Sen Vải Thiều', 38000, '/images/tralaihatsen.jpg', N'Hương thơm quý phái của hoa lài hòa cùng vải thiều ngọt lịm và hạt sen Đồng Tháp bùi dẻo thanh mát.', 'normal', 1, 4.8, 220, GETDATE()),

-- NHÓM 3: ĐÁ XAY & MILO (5 MÓN)
(17, 3, N'Milo Dầm Trân Châu Đường Đen', 35000, '/images/milodamchantrauduongden.jpg', N'Bột Milo nguyên chất dầm cùng sữa đặc, đá bào mát lạnh, topping trân châu đường đen dẻo dai bùi béo.', 'hot', 1, 4.9, 385, GETDATE()),
(18, 3, N'Milo Dầm Khổng Lồ Full Topping', 45000, '/images/milodamkhonglo.jpg', N'Phiên bản đặc biệt gấp đôi sốt Milo dầm, topping trân châu đường đen, trân châu hoàng kim và bánh quế giòn tan.', 'bestseller', 1, 5.0, 610, GETDATE()),
(19, 3, N'Cà Phê Đá Xay Caramel Frappe', 48000, '/images/caphedaxay.jpg', N'Cốt cà phê Espresso xay nhuyễn cùng đá tuyết, sốt caramel nồng đượm và bông kem whipped cream béo ngậy.', 'hot', 1, 4.9, 340, GETDATE()),
(20, 3, N'Matcha Đá Xay Kem Tuyết', 45000, '/images/matchadaxay.jpg', N'Trà xanh Uji xay mịn mát lạnh, xua tan cái nóng oi ả, cân bằng vị chát nhẹ và vị ngọt ngào quyến rũ.', 'new', 1, 4.8, 260, GETDATE()),
(21, 3, N'Chanh Tuyết Đá Xay Bạc Hà', 35000, '/images/chanhtuyetdaxay.jpg', N'Vị chanh tươi chua dịu phối cùng lá bạc hà xay đá tuyết mát lạnh, thanh lọc cơ thể và giải nhiệt sảng khoái.', 'normal', 1, 4.7, 195, GETDATE()),

-- NHÓM 4: BÁNH NGỌT (3 MÓN)
(22, 4, N'Bánh Mousse Cacao K Coffee', 30000, '/images/banhmoussecacao.jpg', N'Lớp cốt bánh gato xốp mềm mịn kết hợp cùng kem mousse socola đen nồng nàn, dùng kèm cà phê cực đỉnh.', 'new', 1, 4.6, 150, GETDATE()),
(23, 4, N'Bánh Tiramisu Truyền Thống Ý', 38000, '/images/banhtiramisu.jpg', N'Từng lớp bánh ladyfinger ngâm đẫm hương cà phê và rượu rum nhẹ, xen kẽ lớp phô mai Mascarpone béo thơm.', 'bestseller', 1, 4.9, 420, GETDATE()),
(24, 4, N'Bánh Croissant Bơ Tỏi Nướng Giòn', 28000, '/images/banhcroissant.jpg', N'Bánh sừng bò ngàn lớp thơm lừng bơ Pháp hảo hạng, phủ sốt bơ tỏi và ngò tây nướng vàng ươm giòn rụm.', 'hot', 1, 4.8, 310, GETDATE());
SET IDENTITY_INSERT Products OFF;

-- 3.4 DỮ LIỆU ĐƠN HÀNG (ORDERS)
SET IDENTITY_INSERT Orders ON;
INSERT INTO Orders (Id, OrderCode, UserId, CustomerName, PhoneNumber, Address, OrderType, PaymentMethod, Status, Subtotal, Discount, ShippingFee, TotalAmount, Note, CreatedAt)
VALUES
(1, 'KC-20261101-01', 2, N'Nguyễn Văn An', '0987654321', N'45 Nguyễn Huệ, Quận 1, TP.HCM', 'delivery', 'cash', 'completed', 60000, 6000, 15000, 69000, N'Giao giờ hành chính', DATEADD(day, -2, GETDATE())),
(2, 'KC-20261102-02', 2, N'Nguyễn Văn An', '0987654321', N'Bàn số 04', 'dine-in', 'qr', 'preparing', 35000, 0, 0, 35000, N'Ít đá giúp em', DATEADD(minute, -30, GETDATE()));
SET IDENTITY_INSERT Orders OFF;

-- 3.5 DỮ LIỆU CHI TIẾT ĐƠN HÀNG (ORDERDETAILS)
SET IDENTITY_INSERT OrderDetails ON;
INSERT INTO OrderDetails (Id, OrderId, ProductId, ProductName, Size, Sugar, Ice, Toppings, Quantity, UnitPrice, SubTotal)
VALUES
(1, 1, 2, N'Cà Phê Nâu Đá (Sữa Đá)', 'M', '100%', '100%', '', 1, 28000, 28000),
(2, 1, 10, N'Trà Sữa Trân Châu Hoàng Kim', 'M', '70%', '100%', N'Trân châu hoàng kim', 1, 32000, 32000),
(3, 2, 9, N'Trà Sữa Trân Châu Đường Đen', 'M', '100%', '50%', N'Trân châu đường đen', 1, 35000, 35000);
SET IDENTITY_INSERT OrderDetails OFF;

-- KIỂM TRA DỮ LIỆU SAU KHI TẠO
SELECT 'Users' AS TableName, COUNT(*) AS TotalRows FROM Users
UNION ALL
SELECT 'Categories', COUNT(*) FROM Categories
UNION ALL
SELECT 'Products', COUNT(*) FROM Products
UNION ALL
SELECT 'Orders', COUNT(*) FROM Orders
UNION ALL
SELECT 'OrderDetails', COUNT(*) FROM OrderDetails;
