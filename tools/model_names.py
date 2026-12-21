"""ESPN display names -> football-data.co.uk names (only the ones that differ)."""
MAP = {
 'AFC Bournemouth': 'Bournemouth', 'Brighton & Hove Albion': 'Brighton', 'Manchester City': 'Man City',
 'Manchester United': 'Man United', 'Newcastle United': 'Newcastle', 'Nottingham Forest': "Nott'm Forest",
 'Tottenham Hotspur': 'Tottenham', 'Leeds United': 'Leeds', 'Hull City': 'Hull', 'Ipswich Town': 'Ipswich',
 'Coventry City': 'Coventry',
 'Atlético Madrid': 'Ath Madrid', 'Athletic Club': 'Ath Bilbao', 'Real Sociedad': 'Sociedad', 'Espanyol': 'Espanol',
 'Rayo Vallecano': 'Vallecano', 'Racing Santander': 'Santander', 'Deportivo': 'La Coruna', 'Celta Vigo': 'Celta',
 'Málaga': 'Malaga', 'Alavés': 'Alaves', 'Real Betis': 'Betis',
 '1. FC Union Berlin': 'Union Berlin', 'Bayer Leverkusen': 'Leverkusen', 'Borussia Dortmund': 'Dortmund',
 'Borussia Mönchengladbach': "M'gladbach", 'Eintracht Frankfurt': 'Ein Frankfurt', 'FC Augsburg': 'Augsburg',
 'FC Cologne': 'FC Koln', 'Hamburg SV': 'Hamburg', 'SC Freiburg': 'Freiburg', 'SC Paderborn 07': 'Paderborn',
 'SV Elversberg': 'Elversberg', 'TSG Hoffenheim': 'Hoffenheim', 'VfB Stuttgart': 'Stuttgart', 'Bayern Munich': 'Bayern Munich',
 'Werder Bremen': 'Werder Bremen', 'RB Leipzig': 'RB Leipzig', 'Mainz': 'Mainz', '1. FSV Mainz 05': 'Mainz',
 'FC Schalke 04': 'Schalke 04', 'Schalke 04': 'Schalke 04', 'VfL Wolfsburg': 'Wolfsburg', 'FC St. Pauli': 'St Pauli',
 'AS Roma': 'Roma', 'AC Milan': 'Milan', 'Internazionale': 'Inter',
}
ESPN = {'E0': 'eng.1', 'SP1': 'esp.1', 'I1': 'ita.1', 'D1': 'ger.1'}
def fd(name): return MAP.get(name, name)
