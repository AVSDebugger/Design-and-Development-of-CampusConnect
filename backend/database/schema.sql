-- MySQL dump 10.13  Distrib 8.0.44, for Win64 (x86_64)
--
-- Host: localhost    Database: campus_connect
-- ------------------------------------------------------
-- Server version	8.0.44

/*!40101 SET @OLD_CHARACTER_SET_CLIENT=@@CHARACTER_SET_CLIENT */;
/*!40101 SET @OLD_CHARACTER_SET_RESULTS=@@CHARACTER_SET_RESULTS */;
/*!40101 SET @OLD_COLLATION_CONNECTION=@@COLLATION_CONNECTION */;
/*!50503 SET NAMES utf8 */;
/*!40103 SET @OLD_TIME_ZONE=@@TIME_ZONE */;
/*!40103 SET TIME_ZONE='+00:00' */;
/*!40014 SET @OLD_UNIQUE_CHECKS=@@UNIQUE_CHECKS, UNIQUE_CHECKS=0 */;
/*!40014 SET @OLD_FOREIGN_KEY_CHECKS=@@FOREIGN_KEY_CHECKS, FOREIGN_KEY_CHECKS=0 */;
/*!40101 SET @OLD_SQL_MODE=@@SQL_MODE, SQL_MODE='NO_AUTO_VALUE_ON_ZERO' */;
/*!40111 SET @OLD_SQL_NOTES=@@SQL_NOTES, SQL_NOTES=0 */;

--
-- Table structure for table `admin_password_resets`
--

DROP TABLE IF EXISTS `admin_password_resets`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `admin_password_resets` (
  `reset_id` int NOT NULL AUTO_INCREMENT,
  `admin_id` int NOT NULL,
  `otp_hash` varchar(255) NOT NULL,
  `expires_at` datetime NOT NULL,
  `attempts` int DEFAULT '0',
  `verified_at` datetime DEFAULT NULL,
  `created_at` timestamp NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (`reset_id`),
  KEY `admin_id` (`admin_id`),
  CONSTRAINT `admin_password_resets_ibfk_1` FOREIGN KEY (`admin_id`) REFERENCES `admins` (`admin_id`) ON DELETE CASCADE
) ENGINE=InnoDB AUTO_INCREMENT=14 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `admin_password_resets`
--

LOCK TABLES `admin_password_resets` WRITE;
/*!40000 ALTER TABLE `admin_password_resets` DISABLE KEYS */;
/*!40000 ALTER TABLE `admin_password_resets` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `admins`
--

DROP TABLE IF EXISTS `admins`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `admins` (
  `admin_id` int NOT NULL AUTO_INCREMENT,
  `full_name` varchar(100) NOT NULL,
  `email` varchar(100) NOT NULL,
  `password_hash` varchar(255) NOT NULL,
  `role` varchar(30) DEFAULT 'admin',
  `created_at` timestamp NULL DEFAULT CURRENT_TIMESTAMP,
  `department` varchar(100) DEFAULT 'Administration',
  `account_status` varchar(20) DEFAULT 'Active',
  PRIMARY KEY (`admin_id`),
  UNIQUE KEY `email` (`email`)
) ENGINE=InnoDB AUTO_INCREMENT=2 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `admins`
--

LOCK TABLES `admins` WRITE;
/*!40000 ALTER TABLE `admins` DISABLE KEYS */;
INSERT INTO `admins` VALUES (1,'Savi','vidulayeole66@gmail.com','scrypt:32768:8:1$zXQrdnhWAJKeOk4z$d6790ebc1bb4d78679b85b17824cd1ca4855a2ad0681faef804154a31a25ef8bd858b538275b468b383f0e53cea475d9994af2b0163ae00eda0e6874c1cbdb47','admin','2026-11-26 17:33:06','Administration','Active');
/*!40000 ALTER TABLE `admins` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `alumni`
--

DROP TABLE IF EXISTS `alumni`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `alumni` (
  `alumni_id` int NOT NULL AUTO_INCREMENT,
  `full_name` varchar(100) NOT NULL,
  `email` varchar(100) NOT NULL,
  `phone` varchar(10) NOT NULL,
  `course_id` int NOT NULL,
  `passing_year` int NOT NULL,
  `prn` varchar(50) NOT NULL,
  `password_hash` varchar(255) NOT NULL,
  `verification_status` varchar(20) DEFAULT 'Pending',
  `registered_at` timestamp NULL DEFAULT CURRENT_TIMESTAMP,
  `location` varchar(150) DEFAULT NULL,
  `skills` text,
  `bio` text,
  `profile_photo` varchar(255) DEFAULT NULL,
  PRIMARY KEY (`alumni_id`),
  UNIQUE KEY `email` (`email`),
  UNIQUE KEY `prn` (`prn`),
  KEY `course_id` (`course_id`),
  CONSTRAINT `alumni_ibfk_1` FOREIGN KEY (`course_id`) REFERENCES `courses` (`course_id`)
) ENGINE=InnoDB AUTO_INCREMENT=7 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `alumni`
--

LOCK TABLES `alumni` WRITE;
/*!40000 ALTER TABLE `alumni` DISABLE KEYS */;
INSERT INTO `alumni` VALUES (1,'VIDULA SANJAY YEOLE','vidulayeole66@gmail.com','8767025266',4,2026,'4544545','scrypt:32768:8:1$5eHzSOH1y3GRlE9v$3032199779b1d71cf640d6ea81ab2ea5bd0946a8cc9845ef76f71feca15210894707a57b83917f11841ee1b1e39f25eb22f67b205d4e55f68efd5524a1df4cf6','Verified','2026-11-28 14:03:27','Nashik, Maharashtra','Python, Java, HTML, CSS','I am a passionate and motivated Computer Applications student with a strong interest in software development and emerging technologies. I have knowledge of programming languages such as Java and Python, along with web technologies including HTML, CSS, JavaScript, PHP, and MySQL. I enjoy learning new technologies, solving problems, and developing practical projects. I am always eager to improve my technical skills, explore new opportunities, and grow as a software professional.','1_11da81ebe584482d91cb16e17908a456.jpg'),(2,'gargi sanjay yeole','gargiyeole@gmail.com','9322265973',2,2028,'1234567','scrypt:32768:8:1$rPIGCOEvu02kRlaS$33d7d78a1e02deed912095cb41cbc580d840e25595498b96236f5d87f3fcad6eb098dcfe72e77b712f4349365efe62f5a869363dcc9186b45078b16a80078080','Rejected','2026-11-28 19:35:21',NULL,NULL,NULL,NULL),(3,'Bhavesh Wani','bwani1114@gmail.com','9555606270',3,2028,'20246098324','scrypt:32768:8:1$l7nq4kLT8vbNxICU$7b8498a9e097d43479d873a46877428fbc8d9b765245ff619c4884ea1b3e6c40bdc6d69e25bde6c314eaab667800d5ac0606196ddf2c9778a08f9ecc46491e71','Verified','2026-11-29 13:25:31','Nashik Maharashtra','','',NULL),(5,'xyz','xyz@123gnail.com','8989898990',1,2028,'6789054321','scrypt:32768:8:1$STaW2ZL5YFflTbnc$93160215d68c1d0a74d02cca48fee9d12ae222efe7a6cf0713ac407992b399d454650cf83092c8492875a37ecabee09f0c21c320be8d5249921360e4efd6f106','Verified','2026-12-17 17:47:15',NULL,NULL,NULL,NULL),(6,'Anjali Deore','anjalideore57@gmail.com','7350193195',4,2024,'2021015400134877','scrypt:32768:8:1$FN9TGHqh3wtH5d6x$465b47856e8463d47fb0eb946f4f2a259f32e77b674263e387f7190840a3ce2fdd3f988304519071fbf4a9fba977f7e64fce809f8bfec9d18b48de9508aadf13','Verified','2026-12-18 05:05:49','Nashik, Maharashtra','Skills: Python, Java, HTML, CSS','',NULL);
/*!40000 ALTER TABLE `alumni` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `alumni_experiences`
--

DROP TABLE IF EXISTS `alumni_experiences`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `alumni_experiences` (
  `experience_id` int NOT NULL AUTO_INCREMENT,
  `alumni_id` int NOT NULL,
  `company` varchar(150) NOT NULL,
  `designation` varchar(100) NOT NULL,
  `employment_type` varchar(50) DEFAULT NULL,
  `start_date` date DEFAULT NULL,
  `end_date` date DEFAULT NULL,
  `is_current` tinyint(1) DEFAULT '0',
  `description` text,
  PRIMARY KEY (`experience_id`),
  KEY `alumni_id` (`alumni_id`),
  CONSTRAINT `alumni_experiences_ibfk_1` FOREIGN KEY (`alumni_id`) REFERENCES `alumni` (`alumni_id`) ON DELETE CASCADE
) ENGINE=InnoDB AUTO_INCREMENT=14 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `alumni_experiences`
--

LOCK TABLES `alumni_experiences` WRITE;
/*!40000 ALTER TABLE `alumni_experiences` DISABLE KEYS */;
INSERT INTO `alumni_experiences` VALUES (10,1,'Upturn India Technology','Backend Developer','Internship','2026-01-01','2026-06-06',0,'Backend development'),(11,1,'TCS','Software Developer','Part-time','2026-01-14',NULL,1,'Software Developer'),(12,1,'Infosys','Backend Developer','Full-time','2026-11-30',NULL,1,'Backend Development Using hrml css'),(13,6,'Internshala','Session Sheduling','Part-time','2026-01-01','2026-04-06',0,'Schedule Online Session');
/*!40000 ALTER TABLE `alumni_experiences` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `alumni_password_resets`
--

DROP TABLE IF EXISTS `alumni_password_resets`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `alumni_password_resets` (
  `reset_id` int NOT NULL AUTO_INCREMENT,
  `alumni_id` int NOT NULL,
  `otp_hash` varchar(255) NOT NULL,
  `expires_at` datetime NOT NULL,
  `attempts` int DEFAULT '0',
  `verified_at` datetime DEFAULT NULL,
  `created_at` timestamp NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (`reset_id`),
  KEY `alumni_id` (`alumni_id`),
  CONSTRAINT `alumni_password_resets_ibfk_1` FOREIGN KEY (`alumni_id`) REFERENCES `alumni` (`alumni_id`) ON DELETE CASCADE
) ENGINE=InnoDB AUTO_INCREMENT=16 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `alumni_password_resets`
--

LOCK TABLES `alumni_password_resets` WRITE;
/*!40000 ALTER TABLE `alumni_password_resets` DISABLE KEYS */;
INSERT INTO `alumni_password_resets` VALUES (12,3,'scrypt:32768:8:1$ye7cF68cfZjHpKoM$13f7424d5fcf93ed98939cfe341009d9e0f3c955718113d9d9834c5616cfce1acdb2409a35012127f896876eea4c6f3e1d2041792ceb31c8345171b468169454','2026-11-29 19:05:03',5,NULL,'2026-11-29 13:30:09');
/*!40000 ALTER TABLE `alumni_password_resets` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `batches`
--

DROP TABLE IF EXISTS `batches`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `batches` (
  `batch_id` int NOT NULL AUTO_INCREMENT,
  `course_id` int NOT NULL,
  `passing_year` int NOT NULL,
  PRIMARY KEY (`batch_id`),
  UNIQUE KEY `course_id` (`course_id`,`passing_year`),
  CONSTRAINT `batches_ibfk_1` FOREIGN KEY (`course_id`) REFERENCES `courses` (`course_id`)
) ENGINE=InnoDB AUTO_INCREMENT=26 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `batches`
--

LOCK TABLES `batches` WRITE;
/*!40000 ALTER TABLE `batches` DISABLE KEYS */;
INSERT INTO `batches` VALUES (3,1,2020),(7,1,2021),(11,1,2022),(15,1,2023),(19,1,2024),(23,1,2025),(2,2,2020),(6,2,2021),(10,2,2022),(14,2,2023),(18,2,2024),(22,2,2025),(4,3,2020),(8,3,2021),(12,3,2022),(16,3,2023),(20,3,2024),(24,3,2025),(1,4,2020),(5,4,2021),(9,4,2022),(13,4,2023),(17,4,2024),(21,4,2025),(25,4,2026);
/*!40000 ALTER TABLE `batches` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `courses`
--

DROP TABLE IF EXISTS `courses`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `courses` (
  `course_id` int NOT NULL AUTO_INCREMENT,
  `course_name` varchar(100) NOT NULL,
  PRIMARY KEY (`course_id`),
  UNIQUE KEY `course_name` (`course_name`)
) ENGINE=InnoDB AUTO_INCREMENT=5 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `courses`
--

LOCK TABLES `courses` WRITE;
/*!40000 ALTER TABLE `courses` DISABLE KEYS */;
INSERT INTO `courses` VALUES (3,'B.Sc Information Technology'),(1,'BBA'),(2,'BCA'),(4,'MCA');
/*!40000 ALTER TABLE `courses` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `event_registrations`
--

DROP TABLE IF EXISTS `event_registrations`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `event_registrations` (
  `registration_id` int NOT NULL AUTO_INCREMENT,
  `event_id` int NOT NULL,
  `alumni_id` int NOT NULL,
  `registered_at` timestamp NULL DEFAULT CURRENT_TIMESTAMP,
  `status` enum('Registered','Cancelled') DEFAULT 'Registered',
  PRIMARY KEY (`registration_id`),
  UNIQUE KEY `unique_event_alumni` (`event_id`,`alumni_id`),
  KEY `fk_registration_alumni` (`alumni_id`),
  CONSTRAINT `fk_registration_alumni` FOREIGN KEY (`alumni_id`) REFERENCES `alumni` (`alumni_id`) ON DELETE CASCADE,
  CONSTRAINT `fk_registration_event` FOREIGN KEY (`event_id`) REFERENCES `events` (`event_id`) ON DELETE CASCADE
) ENGINE=InnoDB AUTO_INCREMENT=6 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `event_registrations`
--

LOCK TABLES `event_registrations` WRITE;
/*!40000 ALTER TABLE `event_registrations` DISABLE KEYS */;
INSERT INTO `event_registrations` VALUES (1,1,1,'2026-12-09 18:09:12','Registered'),(2,3,1,'2026-12-09 19:03:16','Registered'),(5,1,6,'2026-12-18 05:13:18','Registered');
/*!40000 ALTER TABLE `event_registrations` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `events`
--

DROP TABLE IF EXISTS `events`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `events` (
  `event_id` int NOT NULL AUTO_INCREMENT,
  `title` varchar(150) NOT NULL,
  `description` text,
  `event_date` date NOT NULL,
  `event_time` time DEFAULT NULL,
  `venue` varchar(200) DEFAULT NULL,
  `registration_deadline` date DEFAULT NULL,
  `capacity` int DEFAULT NULL,
  `status` enum('Upcoming','Completed','Cancelled') DEFAULT 'Upcoming',
  `created_by` int DEFAULT NULL,
  `created_at` timestamp NULL DEFAULT CURRENT_TIMESTAMP,
  `updated_at` timestamp NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (`event_id`),
  KEY `fk_events_admin` (`created_by`),
  CONSTRAINT `fk_events_admin` FOREIGN KEY (`created_by`) REFERENCES `admins` (`admin_id`) ON DELETE SET NULL
) ENGINE=InnoDB AUTO_INCREMENT=5 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `events`
--

LOCK TABLES `events` WRITE;
/*!40000 ALTER TABLE `events` DISABLE KEYS */;
INSERT INTO `events` VALUES (1,'Annual Alumni Meet','Reconnect with alumni and faculty.','2027-01-15','10:00:00','College Auditorium','2027-01-10',100,'Upcoming',NULL,'2026-12-09 17:37:10','2026-12-09 17:37:10'),(3,'eventt','eventt','2026-12-11','03:55:00','chalisgonn','2026-12-11',17,'Upcoming',NULL,'2026-12-09 18:53:50','2026-12-09 19:20:13');
/*!40000 ALTER TABLE `events` ENABLE KEYS */;
UNLOCK TABLES;
/*!40103 SET TIME_ZONE=@OLD_TIME_ZONE */;

/*!40101 SET SQL_MODE=@OLD_SQL_MODE */;
/*!40014 SET FOREIGN_KEY_CHECKS=@OLD_FOREIGN_KEY_CHECKS */;
/*!40014 SET UNIQUE_CHECKS=@OLD_UNIQUE_CHECKS */;
/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
/*!40111 SET SQL_NOTES=@OLD_SQL_NOTES */;

-- Dump completed on 2026-12-18 11:03:30
