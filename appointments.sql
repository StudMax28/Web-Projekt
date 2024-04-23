-- phpMyAdmin SQL Dump
-- version 5.2.1
-- https://www.phpmyadmin.net/
--
-- Host: 127.0.0.1
-- Erstellungszeit: 22. Apr 2024 um 22:45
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
  `ap_NAME` text NOT NULL,
  `ap_TITLE` text NOT NULL,
  `ap_ENDDATEVOTE` date NOT NULL,
  `ap_DATE` date NOT NULL,
  `ap_LOCATION` text NOT NULL,
  `ap_COMMENTS` text NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Daten für Tabelle `appointment`
--

INSERT INTO `appointment` (`ap_ID`, `ap_NAME`, `ap_TITLE`, `ap_ENDDATEVOTE`, `ap_DATE`, `ap_LOCATION`, `ap_COMMENTS`) VALUES
(1, 'Anakin Skywalker', 'Jedi-Knight', '2024-04-24', '2024-04-23', 'Jedi-Temple', 'Didn\'t got the rank of master!'),
(2, 'Luke Skywalker', 'Jedi-Master', '2024-04-24', '2024-04-23', 'Yavin 4', 'Is still meditating...'),
(3, 'Obi-Wan-Kenobi', 'Jedi-Master', '2024-04-27', '2024-04-25', 'Tatooine', 'Hello there!'),
(4, 'Sidious', 'Darth', '2024-04-29', '2024-04-25', 'Coruscant', 'Endless Powerrrrrr!!!!');

--
-- Indizes der exportierten Tabellen
--

--
-- Indizes für die Tabelle `appointment`
--
ALTER TABLE `appointment`
  ADD PRIMARY KEY (`ap_ID`);

--
-- AUTO_INCREMENT für exportierte Tabellen
--

--
-- AUTO_INCREMENT für Tabelle `appointment`
--
ALTER TABLE `appointment`
  MODIFY `ap_ID` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=7;
COMMIT;

/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
