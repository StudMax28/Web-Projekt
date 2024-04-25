-- phpMyAdmin SQL Dump
-- version 5.2.1
-- https://www.phpmyadmin.net/
--
-- Host: 127.0.0.1
-- Erstellungszeit: 25. Apr 2024 um 16:03
-- Server-Version: 10.4.32-MariaDB
-- PHP-Version: 8.2.12

SET SQL_MODE = "NO_AUTO_VALUE_ON_ZERO";
START TRANSACTION;
SET time_zone = "+00:00";


/*!40101 SET @OLD_CHARACTER_SET_CLIENT=@@CHARACTER_SET_CLIENT */;
/*!40101 SET @OLD_CHARACTER_SET_RESULTS=@@CHARACTER_SET_RESULTS */;
/*!40101 SET @OLD_COLLATION_CONNECTION=@@COLLATION_CONNECTION */;
/*!40101 SET NAMES utf8mb4 */;

--
-- Datenbank: `appointments`
--

-- --------------------------------------------------------

--
-- Tabellenstruktur für Tabelle `appointment`
--

CREATE TABLE `appointment` (
  `ap_ID` int(11) NOT NULL,
  `ap_TITLE` text NOT NULL,
  `ap_ENDDATEVOTE` date NOT NULL,
  `ap_DATE` date NOT NULL,
  `ap_LOCATION` text NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Daten für Tabelle `appointment`
--

INSERT INTO `appointment` (`ap_ID`, `ap_TITLE`, `ap_ENDDATEVOTE`, `ap_DATE`, `ap_LOCATION`) VALUES
(1, 'Fussball-Training', '2024-04-28', '2024-04-30', 'Prater'),
(2, 'Grillen', '2024-06-01', '2024-06-20', 'Donauinsel'),
(3, 'Geburtstagsfeier Max', '2024-07-01', '2024-07-20', 'Loft'),
(4, 'Kino - Dune 2', '2024-05-01', '2024-05-02', 'Artemis-Kino');

-- --------------------------------------------------------

--
-- Tabellenstruktur für Tabelle `comments`
--

CREATE TABLE `comments` (
  `c_id` int(11) NOT NULL,
  `c_ap_id` int(11) NOT NULL,
  `c_user_id` int(11) NOT NULL,
  `c_text` text NOT NULL,
  `c_timestamp` datetime NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Daten für Tabelle `comments`
--

INSERT INTO `comments` (`c_id`, `c_ap_id`, `c_user_id`, `c_text`, `c_timestamp`) VALUES
(1, 3, 4, 'Weis noch ned ob ich da schon in Tirol bin :/', '2024-04-24 17:33:00'),
(2, 1, 3, 'Nimmt jemand noch eine Pumpe mit?', '2024-04-25 08:47:00'),
(3, 2, 1, 'Ich nehm geilen Seitan mit :D', '2024-04-23 15:29:02');

-- --------------------------------------------------------

--
-- Tabellenstruktur für Tabelle `termine`
--

CREATE TABLE `termine` (
  `t_id` int(11) NOT NULL,
  `ap_id` int(11) NOT NULL,
  `t_terminbeginn` datetime NOT NULL,
  `t_terminende` datetime NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Daten für Tabelle `termine`
--

INSERT INTO `termine` (`t_id`, `ap_id`, `t_terminbeginn`, `t_terminende`) VALUES
(5, 1, '2024-04-30 10:00:00', '2024-04-25 12:00:00'),
(6, 1, '2024-04-30 12:00:00', '2024-04-30 14:00:00'),
(7, 1, '2024-04-30 14:00:00', '2024-04-30 16:00:00'),
(8, 2, '2024-06-20 13:00:00', '2024-06-20 19:00:00'),
(9, 2, '2024-06-21 13:00:00', '2024-06-21 19:00:00'),
(10, 2, '2024-06-22 13:00:00', '2024-06-22 19:00:00'),
(11, 3, '2024-06-28 19:00:00', '2024-06-28 23:00:00'),
(12, 3, '2024-07-05 19:00:00', '2024-07-05 23:00:00'),
(13, 4, '2024-05-02 13:15:00', '2024-05-02 15:15:00'),
(14, 4, '2024-05-02 16:00:00', '2024-05-02 18:00:00'),
(15, 4, '2024-05-02 19:30:00', '2024-05-02 21:30:00'),
(16, 4, '2024-05-02 20:15:00', '2024-05-02 22:15:00');

-- --------------------------------------------------------

--
-- Tabellenstruktur für Tabelle `users`
--

CREATE TABLE `users` (
  `u_id` int(11) NOT NULL,
  `u_username` text NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Daten für Tabelle `users`
--

INSERT INTO `users` (`u_id`, `u_username`) VALUES
(1, 'Max'),
(2, 'Vitus'),
(3, 'Lisa'),
(4, 'Patrick');

-- --------------------------------------------------------

--
-- Tabellenstruktur für Tabelle `votes`
--

CREATE TABLE `votes` (
  `v_id` int(11) NOT NULL,
  `v_user_id` int(11) NOT NULL,
  `v_termin_id` int(11) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Daten für Tabelle `votes`
--

INSERT INTO `votes` (`v_id`, `v_user_id`, `v_termin_id`) VALUES
(1, 1, 5),
(2, 1, 6),
(3, 1, 9),
(4, 1, 11),
(5, 1, 15),
(6, 2, 5),
(7, 2, 8),
(8, 2, 11),
(9, 2, 13),
(10, 2, 14),
(11, 3, 5),
(12, 3, 6),
(13, 3, 10),
(14, 3, 11),
(15, 3, 15),
(16, 3, 16),
(17, 4, 8),
(18, 4, 12),
(19, 4, 14),
(20, 4, 15);

--
-- Indizes der exportierten Tabellen
--

--
-- Indizes für die Tabelle `appointment`
--
ALTER TABLE `appointment`
  ADD PRIMARY KEY (`ap_ID`);

--
-- Indizes für die Tabelle `comments`
--
ALTER TABLE `comments`
  ADD PRIMARY KEY (`c_id`),
  ADD KEY `comment-appointment` (`c_ap_id`),
  ADD KEY `comment-user` (`c_user_id`);

--
-- Indizes für die Tabelle `termine`
--
ALTER TABLE `termine`
  ADD PRIMARY KEY (`t_id`),
  ADD KEY `ap_id` (`ap_id`);

--
-- Indizes für die Tabelle `users`
--
ALTER TABLE `users`
  ADD PRIMARY KEY (`u_id`);

--
-- Indizes für die Tabelle `votes`
--
ALTER TABLE `votes`
  ADD PRIMARY KEY (`v_id`),
  ADD KEY `user-votes` (`v_user_id`),
  ADD KEY `termine-votes` (`v_termin_id`);

--
-- AUTO_INCREMENT für exportierte Tabellen
--

--
-- AUTO_INCREMENT für Tabelle `appointment`
--
ALTER TABLE `appointment`
  MODIFY `ap_ID` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=5;

--
-- AUTO_INCREMENT für Tabelle `comments`
--
ALTER TABLE `comments`
  MODIFY `c_id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=4;

--
-- AUTO_INCREMENT für Tabelle `termine`
--
ALTER TABLE `termine`
  MODIFY `t_id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=17;

--
-- AUTO_INCREMENT für Tabelle `users`
--
ALTER TABLE `users`
  MODIFY `u_id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=5;

--
-- AUTO_INCREMENT für Tabelle `votes`
--
ALTER TABLE `votes`
  MODIFY `v_id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=21;

--
-- Constraints der exportierten Tabellen
--

--
-- Constraints der Tabelle `comments`
--
ALTER TABLE `comments`
  ADD CONSTRAINT `comment-appointment` FOREIGN KEY (`c_ap_id`) REFERENCES `appointment` (`ap_ID`) ON DELETE CASCADE ON UPDATE CASCADE,
  ADD CONSTRAINT `comment-user` FOREIGN KEY (`c_user_id`) REFERENCES `users` (`u_id`) ON DELETE CASCADE ON UPDATE CASCADE;

--
-- Constraints der Tabelle `termine`
--
ALTER TABLE `termine`
  ADD CONSTRAINT `ap_id` FOREIGN KEY (`ap_id`) REFERENCES `appointment` (`ap_ID`) ON DELETE CASCADE ON UPDATE CASCADE;

--
-- Constraints der Tabelle `votes`
--
ALTER TABLE `votes`
  ADD CONSTRAINT `termine-votes` FOREIGN KEY (`v_termin_id`) REFERENCES `termine` (`t_id`) ON DELETE CASCADE ON UPDATE CASCADE,
  ADD CONSTRAINT `user-votes` FOREIGN KEY (`v_user_id`) REFERENCES `users` (`u_id`) ON DELETE CASCADE ON UPDATE CASCADE;
COMMIT;

/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
