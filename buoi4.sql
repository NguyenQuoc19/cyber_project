-- Tạo database, table, column và dữ liệu theo sơ đồ diagram đã cho
CREATE DATABASE IF NOT EXISTS `homework`;
USE `homework`;

-- USER TABLE
-- created table:
CREATE TABLE `user` (
    `user_id` INT AUTO_INCREMENT PRIMARY KEY,
    `full_name` VARCHAR(255) NOT NULL,
    `email` VARCHAR(255) NOT NULL,
    `password` VARCHAR(255) NOT NULL
);

-- insert data:
INSERT INTO `user` (`full_name`, `email`, `password`)  VALUES 
("Nguyen Van A", "nguyenvana@example.com", "password123"),
("Nguyen Van B", "nguyenvanb@example.com", "password123"),
("Nguyen Van C", "nguyenvanc@example.com", "password123"),
("Nguyen Van D", "nguyenvand@example.com", "password123"),
("Nguyen Van E", "nguyenvane@example.com", "password123"),
("Nguyen Van F", "nguyenvanf@example.com", "password123"),
("Nguyen Van G", "nguyenvang@example.com", "password123"),
("Nguyen Van H", "nguyenvanh@example.com", "password123"),
("Nguyen Van K", "nguyenvank@example.com", "password123"),
("Nguyen Van M", "nguyenvanm@example.com", "password123");

-- FOOD TYPE TABLE
-- create table:
CREATE TABLE `food_type` (
    `type_id` INT AUTO_INCREMENT PRIMARY KEY,
    `type_name` VARCHAR(100) NOT NULL
);

-- insert data:
INSERT INTO `food_type` (`type_name`)  VALUES 
("Fast Food"),
("Vegetarian"),
("Desserts"),
("Beverages"),
("Seafood");

-- FOOD TABLE
-- create table:
CREATE TABLE `food` (
    `food_id` INT AUTO_INCREMENT PRIMARY KEY,
    `food_name` VARCHAR(255) NOT NULL,
    `image` VARCHAR(255),
    `price` DECIMAL(10, 2) NOT NULL,
    `desc` TEXT,
    `type_id` INT NOT NULL,
    CONSTRAINT `fk_food_type` FOREIGN KEY (`type_id`) REFERENCES `food_type`(`type_id`)
);

-- insert data:
INSERT INTO `food` (`food_name`, `image`, `price`, `desc`, `type_id`) VALUES
("Burger", "burger.jpg", 5.99, "Delicious beef burger", 1),
("Veggie Salad", "veggie_salad.jpg", 4.99, "Fresh vegetable salad", 2),
("Chocolate Cake", "chocolate_cake  .jpg", 3.99, "Rich chocolate cake", 3),
("Lemonade", "lemonade.jpg", 1.99, "Refreshing lemonade drink", 4),
("Grilled Salmon", "grilled_salmon.jpg", 12.99, "Tasty grilled salmon", 5),
("Fries", "fries.jpg", 2.99, "Crispy french fries", 1),
("Fruit Smoothie", "fruit_smoothie.jpg", 3.49, "Healthy fruit smoothie", 4),
("Ice Cream", "ice_cream.jpg", 2.49, "Creamy ice cream scoop", 3),
("Veggie Burger", "veggie_burger.jpg", 6.49, "Delicious veggie burger", 2),
("Shrimp Cocktail", "shrimp_cocktail.jpg", 9.99, "Fresh shrimp cocktail", 5);

-- SUB FOOD TABLE
-- create table:
CREATE TABLE `sub_food` (
    `sub_id` INT AUTO_INCREMENT PRIMARY KEY,
    `sub_name` VARCHAR(100) NOT NULL,
    `sub_price` DECIMAL(10, 2) NOT NULL,
    `food_id` INT NOT NULL,
    CONSTRAINT `fk_food` FOREIGN KEY (`food_id`) REFERENCES `food`(`food_id`)
);

-- insert data: 
INSERT INTO `sub_food` (`sub_name`, `sub_price`, `food_id`) VALUES
("Extra Cheese", 0.99, 1),
("Bacon", 1.49, 1),
("Avocado", 1.29, 2),
("Nuts", 0.79, 3),
("Ice", 0.50, 4);  

-- ORDER TABLE
-- create table:
CREATE TABLE `order` (
    `user_id` INT NOT NULL,
    `food_id` INT NOT NULL,
    `amount` INT NOT NULL,
    `code` VARCHAR(50) NOT NULL,
    `arr_sub_id` VARCHAR(255),
    CONSTRAINT `pk_order` PRIMARY KEY (`user_id`, `food_id`, `code`),
    CONSTRAINT `fk_order_type` FOREIGN KEY (`user_id`) REFERENCES `user`(`user_id`),
    CONSTRAINT `fk_order_typpe` FOREIGN KEY (`food_id`) REFERENCES `food`(`food_id`)
);

-- insert data:
INSERT INTO `order` (`user_id`, `food_id`, `amount`, `code`) VALUES
(1, 1, 2, "ORD001"),
(1, 3, 1, "ORD002"),
(1, 4, 2, "ORD003"),
(1, 5, 1, "ORD004"),
(1, 6, 1, "ORD005"),
(1, 7, 1, "ORD006"),
(2, 1, 1, "ORD007"),
(2, 3, 1, "ORD008"),
(2, 4, 1, "ORD009"),
(2, 5, 2, "ORD010"),
(2, 6, 1, "ORD011"),
(2, 7, 2, "ORD012"),
(3, 2, 3, "ORD013"),
(3, 3, 2, "ORD014"),
(3, 4, 1, "ORD015"),
(3, 5, 1, "ORD016"),
(3, 8, 2, "ORD017"),
(3, 9, 1, "ORD018"),
(4, 2, 2, "ORD019"),
(4, 3, 1, "ORD020"),
(4, 5, 1, "ORD021"),
(4, 9, 2, "ORD022"),
(5, 4, 2, "ORD023"),
(5, 10, 1, "ORD024"),
(6, 1, 1, "ORD025"),
(7, 2, 2, "ORD026");

-- RESTAURANT TBALE 
-- create table:
CREATE TABLE `restaurant` (
    `res_id` INT AUTO_INCREMENT PRIMARY KEY,
    `res_name` VARCHAR(255) NOT NULL,
    `image` VARCHAR(255),
    `desc` TEXT
);

-- insert data:
INSERT INTO `restaurant` (`res_name`, `image`, `desc`) VALUES
("The Gourmet Kitchen", "gourmet_kitchen.jpg", "Fine dining restaurant offering exquisite dishes."),
("Healthy Bites", "healthy_bites.jpg", "Restaurant specializing in healthy and organic food."),
("Sweet Treats", "sweet_treats.jpg", "Dessert shop with a variety of sweet delights."),
("Coffee Corner", "coffee_corner.jpg", "Cozy cafe serving premium coffee and snacks."),
("Seafood Shack", "seafood_shack.jpg", "Casual eatery focusing on fresh seafood dishes."),
("Pizza Palace", "pizza_palace.jpg", "Family-friendly pizzeria with a wide range of toppings."),
("Vegan Delights", "vegan_delights.jpg", "Restaurant dedicated to delicious vegan cuisine."),
("Burger Barn", "burger_barn.jpg", "Casual spot for gourmet burgers and fries."),
("Sushi World", "sushi_world.jpg", "Authentic sushi restaurant with fresh ingredients."),
("Taco Town", "taco_town.jpg", "Vibrant eatery serving a variety of tacos and Mexican dishes.");

-- LIKE RES AND RATE RES TABLE
-- create table:
CREATE TABLE `like_res` (
    `user_id` INT NOT NULL,
    `res_id` INT NOT NULL, 
    `date_like` DATETIME DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT `pk_like_res` PRIMARY KEY (`user_id`, `res_id`),
    CONSTRAINT `fk_user_like` FOREIGN KEY (`user_id`) REFERENCES `user`(`user_id`),
    CONSTRAINT `fk_res_like` FOREIGN KEY (`res_id`) REFERENCES `restaurant`(`res_id`)
);

-- insert data:
INSERT INTO `like_res` (`user_id`, `res_id`) VALUES
(1, 2),
(1, 3),
(1, 4),
(1, 5),
(1, 6),
(1, 7),
(1, 9),
(1, 10),
(2, 1),
(2, 3),
(2, 4),
(2, 5),
(2, 8),
(2, 9),
(2, 10),
(3, 1),
(3, 2),
(3, 4),
(3, 5),
(3, 7),
(3, 8),
(3, 10),
(4, 1),
(4, 2),
(4, 3),
(4, 5),
(5, 1),
(5, 2),
(5, 3),
(6, 2),
(7, 3);

-- create table:
CREATE TABLE `rate_res` (
    `user_id` INT NOT NULL,
    `res_id` INT NOT NULL, 
    `amount` INT NOT NULL,
    `date_rate` DATETIME DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT `pk_rate_res` PRIMARY KEY (`user_id`, `res_id`),
    CONSTRAINT `fk_user_rate` FOREIGN KEY (`user_id`) REFERENCES `user`(`user_id`),
    CONSTRAINT `fk_res_rate` FOREIGN KEY (`res_id`) REFERENCES `restaurant`(`res_id`)
    
);

-- insert data:
INSERT INTO `rate_res` (`user_id`, `res_id`, `amount`) VALUES
(1, 1, 5),
(2, 2, 4),
(3, 3, 5),
(4, 4, 3),
(5, 5, 4),
(1, 2, 4),
(2, 3, 5),
(3, 4, 2),
(4, 5, 4),
(5, 1, 5),
(1, 3, 5),
(2, 4, 3),
(3, 5, 4),
(4, 1, 5),
(5, 2, 4),
(1, 4, 2),
(2, 5, 5),
(3, 1, 5),
(4, 2, 4),
(5, 3, 5),
(8, 1, 4),
(9, 2, 5),
(8, 3, 4),
(9, 4, 5),
(8, 5, 4);
-- END: Tạo database, table, column và dữ liệu theo sơ đồ diagram đã cho

-- Tìm 5 người đã like nhà hàng nhiều nhất
SELECT `user`.*, `find_user_like`.`number_reses_like`
FROM `user`
INNER JOIN (
    SELECT `user_id`, COUNT(`res_id`) as `number_reses_like`
	FROM `like_res`
	GROUP BY `user_id`
) AS `find_user_like` ON `find_user_like`.`user_id` = `user`.`user_id`
ORDER BY `number_reses_like` DESC
LIMIT 5 OFFSET 0;
-- END: Tìm 5 người đã like nhà hàng nhiều nhất

-- Tìm 2 nhà hàng có lượt like nhiều nhất
SELECT `restaurant`.*, `find_res_like`.`number_users_like`
FROM `restaurant`
INNER JOIN (
    SELECT `res_id`, COUNT(`user_id`) AS `number_users_like`
    FROM `like_res`
    GROUP BY `res_id`
) AS `find_res_like` ON `find_res_like`.`res_id` = `restaurant`.`res_id`
ORDER BY `number_users_like` DESC
LIMIT 2 OFFSET 0;
-- END: Tìm 2 nhà hàng có lượt like nhiều nhất

-- Tìm người đã đăt hàng nhiều nhất
-- Mysql < 8.0
SELECT `user`.*, `order_count`.`number_orders`
FROM `user`
INNER JOIN (
    SELECT `user_id`, COUNT(`food_id`) as `number_orders` 
	FROM `order` 
	GROUP BY `user_id`
) AS `order_count` ON `user`.`user_id` = `order_count`.`user_id`
WHERE `order_count`.`number_orders` = (
    SELECT max(`order_count`.`number_orders`)
	FROM (
    	SELECT COUNT(`food_id`) as `number_orders` 
      	FROM `order`
        GROUP BY `user_id` 
	) AS `order_count`
);

-- Mysql > 8.0
WITH order_count AS (
    SELECT `user_id`, COUNT(`food_id`) as `number_orders` 
	FROM `order` 
	GROUP BY `user_id`
)
SELECT `user`.*, `order_count`.`number_orders`
FROM `user`
INNER JOIN `order_count` ON `user`.`user_id` = `order_count`.`user_id`
WHERE `order_count`.`number_orders` = (SELECT MAX(`number_orders`) FROM `order_count`);
-- END: Tìm người đã đăt hàng nhiều nhất

-- Tìm người dùng không hoạt động trong hệ thống (không đặt hàng, không like, không đánh giá nhà hàng).
SELECT `user`.* FROM `user`
LEFT JOIN `order`od ON `user`.`user_id` = od.`user_id`
LEFT JOIN `like_res` lr ON `user`.`user_id` = lr.`user_id`
LEFT JOIN `rate_res`rr ON `user`.`user_id` = rr.`user_id`
WHERE od.`user_id` IS NULL
AND lr.`user_id` IS NULL
AND rr.`user_id` IS NULL;
-- END: Tìm người dùng không hoạt động trong hệ thống
