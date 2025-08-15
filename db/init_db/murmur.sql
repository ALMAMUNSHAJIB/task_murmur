CREATE DATABASE IF NOT EXISTS murmur CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
USE murmur;

-- Users
CREATE TABLE IF NOT EXISTS users (
  id BIGINT UNSIGNED PRIMARY KEY AUTO_INCREMENT,
  username VARCHAR(30) NOT NULL UNIQUE,
  display_name VARCHAR(60) NOT NULL,
  bio VARCHAR(160) DEFAULT NULL,
  created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
) ENGINE=InnoDB;

-- Murmurs
CREATE TABLE IF NOT EXISTS murmurs (
  id BIGINT UNSIGNED PRIMARY KEY AUTO_INCREMENT,
  user_id BIGINT UNSIGNED NOT NULL,
  text VARCHAR(280) NOT NULL,
  like_count INT NOT NULL DEFAULT 0,
  created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  INDEX idx_murmurs_user_created (user_id, created_at DESC),
  CONSTRAINT fk_murmurs_user FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
) ENGINE=InnoDB;

-- Likes (user ↔ murmur unique)
CREATE TABLE IF NOT EXISTS likes (
  user_id BIGINT UNSIGNED NOT NULL,
  murmur_id BIGINT UNSIGNED NOT NULL,
  created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (user_id, murmur_id),
  CONSTRAINT fk_likes_user FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
  CONSTRAINT fk_likes_murmur FOREIGN KEY (murmur_id) REFERENCES murmurs(id) ON DELETE CASCADE
) ENGINE=InnoDB;

-- Follows (follower follows followee)
CREATE TABLE IF NOT EXISTS follows (
  follower_id BIGINT UNSIGNED NOT NULL,
  followee_id BIGINT UNSIGNED NOT NULL,
  created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (follower_id, followee_id),
  CONSTRAINT fk_follows_follower FOREIGN KEY (follower_id) REFERENCES users(id) ON DELETE CASCADE,
  CONSTRAINT fk_follows_followee FOREIGN KEY (followee_id) REFERENCES users(id) ON DELETE CASCADE
) ENGINE=InnoDB;

-- View helpers
CREATE OR REPLACE VIEW user_counts AS
SELECT
  u.id,
  (SELECT COUNT(*) FROM follows f WHERE f.follower_id = u.id) AS followCount,
  (SELECT COUNT(*) FROM follows f WHERE f.followee_id = u.id) AS followedCount
FROM users u;

-- Seed
INSERT INTO users (username, display_name, bio) VALUES
 ('alice','Alice','Loves cats'),
 ('bob','Bob','Coffee > sleep'),
 ('charlie','Charlie','Full-stack tinkerer');

INSERT INTO murmurs (user_id, text) VALUES
 (1,'Hello Murmur!'),
 (2,'My first post ☕'),
 (3,'Shipping side projects.'),
 (1,'Another day, another murmur.');

INSERT INTO follows (follower_id, followee_id) VALUES
 (1,2),(1,3),(2,1);

-- Some likes
INSERT INTO likes (user_id, murmur_id) VALUES (2,1),(3,1);
UPDATE murmurs SET like_count = (SELECT COUNT(*) FROM likes WHERE murmur_id = murmurs.id);
