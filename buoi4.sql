-- Tạo database, table, column và dữ liệu theo sơ đồ diagram đã cho
CREATE DATABASE IF NOT EXISTS `homework`;
USE `homework`;

-- USER TABLE
-- created table:
CREATE TABLE `user` (
    `id` CHAR(36) PRIMARY KEY DEFAULT (UUID()),
    `email` VARCHAR(255) NOT NULL UNIQUE,
    `password` VARCHAR(255) NOT NULL,
    `full_name` VARCHAR(255) NOT NULL,
    `is_deleted` BOOLEAN DEFAULT (false),
    `created_at` DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    `updated_at` DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    `deleted_at` DATETIME NULL
);

-- insert data:
INSERT INTO `user` (`id`, `full_name`, `email`, `password`)  VALUES 
("4a9e1d84-9c4c-4e8a-8c3b-7f6d5e2a1b0c", "Nguyen Van A", "nguyenvana@example.com", "password123"),
("9b5f2c7a-1a2e-4d3f-9b4c-8e7f6d5c4b3a", "Nguyen Van B", "nguyenvanb@example.com", "password123"),
("c3d8e5f2-4b6a-4c8d-8f2e-1b0c9a8f7e6d", "Nguyen Van C", "nguyenvanc@example.com", "password123"),
("f6g9h2j5-k8l0-4m1n-9p2q-3r4s5t6u7v8w", "Nguyen Van D", "nguyenvand@example.com", "password123"),
("1m2n3b4v-5c6x-4z7a-8s9d-0f1g2h3j4k5l", "Nguyen Van E", "nguyenvane@example.com", "password123"),
("e9r7t2y4-u1i8-4o6p-9a5s-d3f2g1h4j7k5", "Nguyen Van F", "nguyenvanf@example.com", "password123"),
("a0b1c2d3-e4f5-4g6h-7i8j-9k0l1m2n3o4p", "Nguyen Van G", "nguyenvang@example.com", "password123"),
("x1y2z3a4-b5c6-4d7e-8f9g-0h1i2j3k4l5m", "Nguyen Van H", "nguyenvanh@example.com", "password123"),
("p9o8i7u6-y5t4-4r3e-2w1q-0a9s8d7f6g5h", "Nguyen Van K", "nguyenvank@example.com", "password123"),
("b2c3d4e5-f6g7-4h8i-9j0k-1l2m3n4o5p6q", "Nguyen Van M", "nguyenvanm@example.com", "password123");

-- FOOD TYPE TABLE
-- create table:
CREATE TABLE `food_type` (
    `id` INT AUTO_INCREMENT PRIMARY KEY,
    `name` VARCHAR(100) NOT NULL UNIQUE,
    `is_deleted` BOOLEAN DEFAULT (false),
    `created_at` DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    `updated_at` DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    `deleted_at` DATETIME NULL
);

-- insert data:
INSERT INTO `food_type` (`name`)  VALUES 
("Fast Food"),
("Vegetarian"),
("Desserts"),
("Beverages"),
("Seafood");

-- FOOD TABLE
-- create table:
CREATE TABLE `food` (
    `id` INT AUTO_INCREMENT PRIMARY KEY,
    `name` VARCHAR(255) NOT NULL UNIQUE,
    `desc` TEXT,
    `image` VARCHAR(255),
    `price` DECIMAL(10, 2) NOT NULL,
    `type_id` INT NOT NULL,
    `is_deleted` BOOLEAN DEFAULT (false),
    `created_at` DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    `updated_at` DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    `deleted_at` DATETIME NULL,
    CONSTRAINT `fk_food_type` FOREIGN KEY (`type_id`) REFERENCES `food_type`(`id`)
);

-- insert data:
INSERT INTO `food` (`name`, `image`, `price`, `desc`, `type_id`) VALUES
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
    `id` INT AUTO_INCREMENT PRIMARY KEY,
    `name` VARCHAR(100) NOT NULL UNIQUE,
    `price` DECIMAL(10, 2) NOT NULL,
    `food_id` INT NOT NULL,
    `is_deleted` BOOLEAN DEFAULT (false),
    `created_at` DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    `updated_at` DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    `deleted_at` DATETIME NULL,
    CONSTRAINT `fk_food` FOREIGN KEY (`food_id`) REFERENCES `food`(`id`)
);

-- insert data: 
INSERT INTO `sub_food` (`name`, `price`, `food_id`) VALUES
("Extra Cheese", 0.99, 1),
("Bacon", 1.49, 1),
("Avocado", 1.29, 2),
("Nuts", 0.79, 3),
("Ice", 0.50, 4);  

-- ORDER TABLE
-- create table:
CREATE TABLE `order` (
    `code` VARCHAR(50) NOT NULL,
    `amount` INT NOT NULL,
    `user_id` CHAR(36) NOT NULL,
    `food_id` INT NOT NULL,
    `arr_sub_id` VARCHAR(255),
    `is_deleted` BOOLEAN DEFAULT (false),
    `created_at` DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    `updated_at` DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    `deleted_at` DATETIME NULL,
    UNIQUE KEY `unique_order_user_food` (`user_id`, `food_id`, `code`),
    CONSTRAINT `pk_order` PRIMARY KEY (`user_id`, `food_id`, `code`),
    CONSTRAINT `fk_order_type` FOREIGN KEY (`user_id`) REFERENCES `user`(`id`),
    CONSTRAINT `fk_order_typpe` FOREIGN KEY (`food_id`) REFERENCES `food`(`id`)
);

-- insert data:
INSERT INTO `order` (`user_id`, `food_id`, `amount`, `code`) VALUES
("4a9e1d84-9c4c-4e8a-8c3b-7f6d5e2a1b0c", 01, 2, "ORD-20251226-5SH9R1"),
("4a9e1d84-9c4c-4e8a-8c3b-7f6d5e2a1b0c", 03, 1, "ORD-20251226-5SH9R2"),
("4a9e1d84-9c4c-4e8a-8c3b-7f6d5e2a1b0c", 04, 2, "ORD-20251226-5SH9R3"),
("4a9e1d84-9c4c-4e8a-8c3b-7f6d5e2a1b0c", 05, 1, "ORD-20251226-5SH9R4"),
("4a9e1d84-9c4c-4e8a-8c3b-7f6d5e2a1b0c", 06, 1, "ORD-20251226-5SH9R5"),
("4a9e1d84-9c4c-4e8a-8c3b-7f6d5e2a1b0c", 07, 1, "ORD-20251226-5SH9R6"),
("9b5f2c7a-1a2e-4d3f-9b4c-8e7f6d5c4b3a", 01, 1, "ORD-20251226-5SH9R7"),
("9b5f2c7a-1a2e-4d3f-9b4c-8e7f6d5c4b3a", 03, 1, "ORD-20251226-5SH9R8"),
("9b5f2c7a-1a2e-4d3f-9b4c-8e7f6d5c4b3a", 04, 1, "ORD-20251226-5SH9R9"),
("9b5f2c7a-1a2e-4d3f-9b4c-8e7f6d5c4b3a", 05, 2, "ORD-20251226-5SH9F1"),
("9b5f2c7a-1a2e-4d3f-9b4c-8e7f6d5c4b3a", 06, 1, "ORD-20251226-5SH9F2"),
("9b5f2c7a-1a2e-4d3f-9b4c-8e7f6d5c4b3a", 07, 2, "ORD-20251226-5SH9F3"),
("c3d8e5f2-4b6a-4c8d-8f2e-1b0c9a8f7e6d", 02, 3, "ORD-20251226-5SH9F4"),
("c3d8e5f2-4b6a-4c8d-8f2e-1b0c9a8f7e6d", 03, 2, "ORD-20251226-5SH9F5"),
("c3d8e5f2-4b6a-4c8d-8f2e-1b0c9a8f7e6d", 04, 1, "ORD-20251226-5SH9F6"),
("c3d8e5f2-4b6a-4c8d-8f2e-1b0c9a8f7e6d", 05, 1, "ORD-20251226-5SH9F7"),
("c3d8e5f2-4b6a-4c8d-8f2e-1b0c9a8f7e6d", 08, 2, "ORD-20251226-5SH9F8"),
("c3d8e5f2-4b6a-4c8d-8f2e-1b0c9a8f7e6d", 09, 1, "ORD-20251226-5SH9F9"),
("f6g9h2j5-k8l0-4m1n-9p2q-3r4s5t6u7v8w", 02, 2, "ORD-20251226-5SH9G1"),
("f6g9h2j5-k8l0-4m1n-9p2q-3r4s5t6u7v8w", 03, 1, "ORD-20251226-5SH9G2"),
("f6g9h2j5-k8l0-4m1n-9p2q-3r4s5t6u7v8w", 05, 1, "ORD-20251226-5SH9G3"),
("f6g9h2j5-k8l0-4m1n-9p2q-3r4s5t6u7v8w", 09, 2, "ORD-20251226-5SH9G4"),
("1m2n3b4v-5c6x-4z7a-8s9d-0f1g2h3j4k5l", 04, 2, "ORD-20251226-5SH9G5"),
("1m2n3b4v-5c6x-4z7a-8s9d-0f1g2h3j4k5l", 10, 1, "ORD-20251226-5SH9G6"),
("e9r7t2y4-u1i8-4o6p-9a5s-d3f2g1h4j7k5", 01, 1, "ORD-20251226-5SH9G7"),
("e9r7t2y4-u1i8-4o6p-9a5s-d3f2g1h4j7k5", 02, 2, "ORD-20251226-5SH9G8");

-- RESTAURANT TBALE 
-- create table:
CREATE TABLE `restaurant` (
    `id` INT AUTO_INCREMENT PRIMARY KEY,
    `name` VARCHAR(255) NOT NULL UNIQUE,
    `desc` TEXT,
    `image` VARCHAR(255),
    `is_deleted` BOOLEAN DEFAULT (false),
    `created_at` DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    `updated_at` DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    `deleted_at` DATETIME NULL
);

-- insert data:
INSERT INTO `restaurant` (`name`, `image`, `desc`) VALUES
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
    `res_id` INT NOT NULL,
    `user_id` CHAR(36) NOT NULL,
    `date_like` DATETIME DEFAULT CURRENT_TIMESTAMP,
    `created_at` DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    `updated_at` DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    UNIQUE KEY `unique_like_user_res` (`user_id`, `res_id`),
    CONSTRAINT `pk_like_res` PRIMARY KEY (`user_id`, `res_id`),
    CONSTRAINT `fk_user_like` FOREIGN KEY (`user_id`) REFERENCES `user`(`id`),
    CONSTRAINT `fk_res_like` FOREIGN KEY (`res_id`) REFERENCES `restaurant`(`id`)
);

-- insert data:
INSERT INTO `like_res` (`user_id`, `res_id`) VALUES
("4a9e1d84-9c4c-4e8a-8c3b-7f6d5e2a1b0c", 2),
("4a9e1d84-9c4c-4e8a-8c3b-7f6d5e2a1b0c", 3),
("4a9e1d84-9c4c-4e8a-8c3b-7f6d5e2a1b0c", 4),
("4a9e1d84-9c4c-4e8a-8c3b-7f6d5e2a1b0c", 5),
("4a9e1d84-9c4c-4e8a-8c3b-7f6d5e2a1b0c", 6),
("4a9e1d84-9c4c-4e8a-8c3b-7f6d5e2a1b0c", 7),
("4a9e1d84-9c4c-4e8a-8c3b-7f6d5e2a1b0c", 9),
("4a9e1d84-9c4c-4e8a-8c3b-7f6d5e2a1b0c", 10),
("9b5f2c7a-1a2e-4d3f-9b4c-8e7f6d5c4b3a", 1),
("9b5f2c7a-1a2e-4d3f-9b4c-8e7f6d5c4b3a", 3),
("9b5f2c7a-1a2e-4d3f-9b4c-8e7f6d5c4b3a", 4),
("9b5f2c7a-1a2e-4d3f-9b4c-8e7f6d5c4b3a", 5),
("9b5f2c7a-1a2e-4d3f-9b4c-8e7f6d5c4b3a", 8),
("9b5f2c7a-1a2e-4d3f-9b4c-8e7f6d5c4b3a", 9),
("9b5f2c7a-1a2e-4d3f-9b4c-8e7f6d5c4b3a", 10),
("c3d8e5f2-4b6a-4c8d-8f2e-1b0c9a8f7e6d", 1),
("c3d8e5f2-4b6a-4c8d-8f2e-1b0c9a8f7e6d", 2),
("c3d8e5f2-4b6a-4c8d-8f2e-1b0c9a8f7e6d", 4),
("c3d8e5f2-4b6a-4c8d-8f2e-1b0c9a8f7e6d", 5),
("c3d8e5f2-4b6a-4c8d-8f2e-1b0c9a8f7e6d", 7),
("c3d8e5f2-4b6a-4c8d-8f2e-1b0c9a8f7e6d", 8),
("c3d8e5f2-4b6a-4c8d-8f2e-1b0c9a8f7e6d", 10),
("f6g9h2j5-k8l0-4m1n-9p2q-3r4s5t6u7v8w", 1),
("f6g9h2j5-k8l0-4m1n-9p2q-3r4s5t6u7v8w", 2),
("f6g9h2j5-k8l0-4m1n-9p2q-3r4s5t6u7v8w", 3),
("f6g9h2j5-k8l0-4m1n-9p2q-3r4s5t6u7v8w", 5),
("1m2n3b4v-5c6x-4z7a-8s9d-0f1g2h3j4k5l", 1),
("1m2n3b4v-5c6x-4z7a-8s9d-0f1g2h3j4k5l", 2),
("1m2n3b4v-5c6x-4z7a-8s9d-0f1g2h3j4k5l", 3),
("e9r7t2y4-u1i8-4o6p-9a5s-d3f2g1h4j7k5", 2),
("a0b1c2d3-e4f5-4g6h-7i8j-9k0l1m2n3o4p", 3);

-- create table:
CREATE TABLE `rate_res` (
    `amount` INT NOT NULL,
    `res_id` INT NOT NULL, 
    `user_id` CHAR(36) NOT NULL,
    `date_rate` DATETIME DEFAULT CURRENT_TIMESTAMP,
    `is_deleted` BOOLEAN DEFAULT (false),
    `created_at` DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    `updated_at` DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    `deleted_at` DATETIME NULL,
    UNIQUE KEY `unique_rate_user_res` (`user_id`, `res_id`),
    CONSTRAINT `pk_rate_res` PRIMARY KEY (`user_id`, `res_id`),
    CONSTRAINT `fk_user_rate` FOREIGN KEY (`user_id`) REFERENCES `user`(`id`),
    CONSTRAINT `fk_res_rate` FOREIGN KEY (`res_id`) REFERENCES `restaurant`(`id`)
);

-- insert data:
INSERT INTO `rate_res` (`user_id`, `res_id`, `amount`) VALUES
("4a9e1d84-9c4c-4e8a-8c3b-7f6d5e2a1b0c", 1, 5),
("9b5f2c7a-1a2e-4d3f-9b4c-8e7f6d5c4b3a", 2, 4),
("c3d8e5f2-4b6a-4c8d-8f2e-1b0c9a8f7e6d", 3, 5),
("f6g9h2j5-k8l0-4m1n-9p2q-3r4s5t6u7v8w", 4, 3),
("1m2n3b4v-5c6x-4z7a-8s9d-0f1g2h3j4k5l", 5, 4),
("4a9e1d84-9c4c-4e8a-8c3b-7f6d5e2a1b0c", 2, 4),
("9b5f2c7a-1a2e-4d3f-9b4c-8e7f6d5c4b3a", 3, 5),
("c3d8e5f2-4b6a-4c8d-8f2e-1b0c9a8f7e6d", 4, 2),
("f6g9h2j5-k8l0-4m1n-9p2q-3r4s5t6u7v8w", 5, 4),
("1m2n3b4v-5c6x-4z7a-8s9d-0f1g2h3j4k5l", 1, 5),
("4a9e1d84-9c4c-4e8a-8c3b-7f6d5e2a1b0c", 3, 5),
("9b5f2c7a-1a2e-4d3f-9b4c-8e7f6d5c4b3a", 4, 3),
("c3d8e5f2-4b6a-4c8d-8f2e-1b0c9a8f7e6d", 5, 4),
("f6g9h2j5-k8l0-4m1n-9p2q-3r4s5t6u7v8w", 1, 5),
("1m2n3b4v-5c6x-4z7a-8s9d-0f1g2h3j4k5l", 2, 4),
("4a9e1d84-9c4c-4e8a-8c3b-7f6d5e2a1b0c", 4, 2),
("9b5f2c7a-1a2e-4d3f-9b4c-8e7f6d5c4b3a", 5, 5),
("c3d8e5f2-4b6a-4c8d-8f2e-1b0c9a8f7e6d", 1, 5),
("f6g9h2j5-k8l0-4m1n-9p2q-3r4s5t6u7v8w", 2, 4),
("1m2n3b4v-5c6x-4z7a-8s9d-0f1g2h3j4k5l", 3, 5),
("x1y2z3a4-b5c6-4d7e-8f9g-0h1i2j3k4l5m", 1, 4),
("p9o8i7u6-y5t4-4r3e-2w1q-0a9s8d7f6g5h", 2, 5),
("x1y2z3a4-b5c6-4d7e-8f9g-0h1i2j3k4l5m", 3, 4),
("p9o8i7u6-y5t4-4r3e-2w1q-0a9s8d7f6g5h", 4, 5),
("x1y2z3a4-b5c6-4d7e-8f9g-0h1i2j3k4l5m", 5, 4);
-- END: Tạo database, table, column và dữ liệu theo sơ đồ diagram đã cho

-- Tìm 5 người đã like nhà hàng nhiều nhất
SELECT `user`.*, `find_user_like`.`number_reses_like`
FROM `user`
INNER JOIN (
    SELECT `user_id`, COUNT(`res_id`) as `number_reses_like`
	FROM `like_res`
	GROUP BY `user_id`
) AS `find_user_like` ON `find_user_like`.`user_id` = `user`.`id` 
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
) AS `find_res_like` ON `find_res_like`.`res_id` = `restaurant`.`id`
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
) AS `order_count` ON `user`.`id` = `order_count`.`user_id`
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
INNER JOIN `order_count` ON `user`.`id` = `order_count`.`user_id`
WHERE `order_count`.`number_orders` = (SELECT MAX(`number_orders`) FROM `order_count`);
-- END: Tìm người đã đăt hàng nhiều nhất

-- Tìm người dùng không hoạt động trong hệ thống (không đặt hàng, không like, không đánh giá nhà hàng).
SELECT `user`.* FROM `user`
LEFT JOIN `order` od ON `user`.`id` = od.`user_id`
LEFT JOIN `like_res` lr ON `user`.`id` = lr.`user_id`
LEFT JOIN `rate_res`rr ON `user`.`id` = rr.`user_id`
WHERE od.`user_id` IS NULL
AND lr.`user_id` IS NULL
AND rr.`user_id` IS NULL;
-- END: Tìm người dùng không hoạt động trong hệ thống
