"""Two last-week classroom activities (owner's own classroom use): Winter Would You Rather + opinion writing (Gr 3-6) and a
Grade 6 Holiday Math Escape (5 locks). AI-generated: not for TPT as-is under TPT's AI policy. PDFs only, no listing kit."""
import os, sys
HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, os.path.dirname(HERE)); sys.path.insert(0, HERE)
from kit import Book, style, W, H, M, INK, GREY, KEYRED
from kit.christmas import christmas_scene, star, gift, ornament, candy_cane
from kit.winter import snowflake
from reportlab.lib.colors import white, HexColor

WYR = ["have a snowball fight or build a snow fort?", "drink hot chocolate or apple cider?", "go skating or tobogganing?",
       "wear mittens or gloves?", "have a snow day or a pizza day?", "build a snowman or make snow angels?",
       "spend winter break at a cottage or in a big city?", "be a penguin or a polar bear?", "give a gift or get a gift?",
       "bake cookies or decorate them?", "read a book by the fire or watch a movie with family?",
       "have it snow every day of winter break or never snow at all?", "ride in a sleigh or on a snowmobile?",
       "have a pet reindeer or a pet penguin?", "make a gingerbread house or a paper snowflake?", "go to a hockey game or play in one?",
       "have winter all year or summer all year?", "wake up early to play in fresh snow or sleep in?",
       "eat a candy cane or a cookie?", "visit the North Pole or the South Pole?", "wear a toque with a pom-pom or earmuffs?",
       "have a winter picnic or a summer picnic?", "learn to ski or learn to snowboard?", "do something kind for a neighbour or for a friend?"]


def wyr(b):
    b.cover(["24 question cards", "opinion writing", "class vote", "no prep"])
    b.guide("Twenty-four winter and holiday \"Would You Rather...?\" cards plus an opinion-paragraph organizer for Grades 3-6. "
            "Use them for discussions, morning meetings, four corners, or quick writes in the last week before the break.",
            [("cards", "Question cards (4 pages)"), ("vote", "Class vote tally"), ("org", "Opinion paragraph organizer"),
             ("good", "Good copy"), ("terms", "Terms of use")],
            [("Ideas", "Read a card aloud; students move to a side of the room, share a reason with a partner, then switch. Finish with "
              "one written opinion paragraph using the organizer."),
             ("Differentiate", "Grade 3: one reason and a sentence starter. Grades 5-6: two reasons with evidence and a counter-argument.")],
            "Ontario Language (2023): <b>Strand D Composition</b> (writing an opinion for a purpose and audience) and "
            "<b>Strand A</b> oral communication (A1 listening and speaking).")
    c = b.c; cw, ch = (W - 2 * M - 12) / 2, 200
    for p in range(4):
        b.page("cards"); y = b.header("Would You Rather...?", f"Cards {p * 6 + 1}-{p * 6 + 6}", name=False)
        for k in range(6):
            i = p * 6 + k; x = M + (k % 2) * (cw + 12); top = y - (k // 2) * (ch + 10)
            c.setDash(4, 3); c.setStrokeColor(GREY); c.roundRect(x, top - ch, cw, ch, 12); c.setDash()
            c.setFillColor(b.t.primary); c.circle(x + 24, top - 24, 14, stroke=0, fill=1)
            c.setFillColor(white); c.setFont("BodyB", 13); c.drawCentredString(x + 24, top - 29, str(i + 1))
            c.setFillColor(b.t.dark); c.setFont("Fredoka", 18); c.drawString(x + 46, top - 30, "Would you rather...")
            b.para(WYR[i], x + 20, top - 56, cw - 40, style(17, 23, INK, "BodyB"))
            snowflake(c, x + cw - 26, top - ch + 24, 12, HexColor("#93C5FD"))
    b.page("vote"); y = b.header("Class Vote", "Tally the votes")
    b.table(["#", "Choice A", "Votes", "Choice B", "Votes"], [(str(i + 1), "", "", "", "") for i in range(10)], M, y,
            [30, 170, 58, 170, 58], rh=46, fs=11)
    b.page("org"); y = b.header("My Opinion", "Opinion paragraph organizer")
    for lab, n in [("Question:", 1), ("My choice (claim): I would rather...", 2), ("Reason 1 + example:", 3), ("Reason 2 + example:", 3),
                   ("Someone might say... but...", 2), ("Conclusion (say your opinion a new way):", 2)]:
        y = b.para(f"<b>{lab}</b>", M, y, W - 2 * M, style(13, 17, b.t.primary)) - 2
        y = b.rule_lines(M, y, W - 2 * M, n, 24) - 14
    b.page("good"); y = b.header("My Opinion: Good Copy", "Publish it")
    c.setFont("BodyB", 12); c.setFillColor(INK); c.drawString(M, y, "Title: ______________________________________________"); y -= 12
    b.rule_lines(M, y, W - 2 * M, int((y - 120) / 28), 28)
    c.setFillColor(GREY); c.setFont("Body", 11); c.drawString(M, 80, "Checklist:  claim  •  two reasons  •  examples  •  conclusion  •  capitals and punctuation")
    b.terms()


# Escape: each lock spells a word; answers map to letters in that lock's answer bank (with decoys).
LOCKS = [
 ("Lock 1: Fraction Frost", "JOY", "B2.5, B2.9",
  [("1/2 + 1/3 = ?", "5/6"), ("What is 3/4 of 20?", "15"), ("2 − 3/8 = ? (write as a mixed number)", "1 5/8")],
  [("5/6", "J"), ("15", "O"), ("1 5/8", "Y"), ("2/5", "A"), ("12", "E"), ("1 3/8", "U")]),
 ("Lock 2: Percent Peppermint", "SNOW", "B2.3",
  [("25% of 80 = ?", "20"), ("10% of 450 = ?", "45"), ("15% of 60 = ?", "9"), ("50% of 7.6 = ?", "3.8")],
  [("20", "S"), ("45", "N"), ("9", "O"), ("3.8", "W"), ("25", "T"), ("4.5", "R"), ("12", "I"), ("0.38", "L")]),
 ("Lock 3: Integer Ice Rink", "GIFT", "B1.3, E1.3",
  [("Which integer is the least: −3, 0, −1, 2?", "−3"),
   ("Point (2, −4) moves 3 units left and 5 units up. Where does it land?", "(−1, 1)"),
   ("Which temperature is coldest: −7°C, −2°C, −11°C, 3°C?", "−11"), ("Point (−4, 3) is in which quadrant?", "II")],
  [("−3", "G"), ("(−1, 1)", "I"), ("−11", "F"), ("II", "T"), ("0", "A"), ("IV", "K"), ("−7", "M"), ("(5, 1)", "P")]),
 ("Lock 4: Pattern Present", "STAR", "C1.3, C2.2, C2.3, C2.4",
  [("Pattern: 4, 7, 10, 13, ... What is term 10?", "31"), ("Solve: 4m + 6 = 34", "7"), ("Evaluate 5x − 2.5 when x = 3", "12.5"),
   ("What is the greatest whole number x that makes 2x + 3 < 15 true?", "5")],
  [("31", "S"), ("7", "T"), ("12.5", "A"), ("5", "R"), ("28", "E"), ("10", "O"), ("13", "N"), ("6", "L")]),
 ("Lock 5: Winter Break Data", "BREAK", "D1.5, B2.12, E2.4, B1.6",
  [("Mean of 6, 9, 12 and 13 = ?", "10"), ("Range of 3, 18, 7 and 11 = ?", "15"), ("3 candy canes cost $1.50. How much do 8 cost?", "$4.00"),
   ("A trapezoid has parallel sides of 6 cm and 10 cm and a height of 4 cm. Area in cm²?", "32"), ("Write 2/5 as a percent.", "40%")],
  [("10", "B"), ("15", "R"), ("$4.00", "E"), ("32", "A"), ("40%", "K"), ("$4.50", "N"), ("64", "D"), ("25%", "S"), ("9", "U")])]
for name, word, _, probs, bank in LOCKS:
    d = dict(bank); assert "".join(d[a] for _, a in probs) == word, name; assert len(set(d.values())) == len(d)


def lock_page(b, lk, key):
    name, word, codes, probs, bank = lk
    b.page("keys" if key else "locks")
    y = b.header(name, f"Grade 6 Math  •  {codes}", name=not key)
    if key: b.key_stamp()
    c = b.c
    y = b.para("Solve each problem. Find your answer in the answer bank and write its letter in the box. The letters spell the code word "
               "that opens this lock!", M, y, W - 2 * M, style(11.5, 15)) - 10
    for i, (q, a) in enumerate(probs, 1):
        b.badge(M + 11, y - 9, i, r=11)
        y2 = b.para(q, M + 30, y, W - 2 * M - 140, style(12.5, 16))
        c.setStrokeColor(b.t.primary); c.setLineWidth(1.2); c.roundRect(M + 30, y2 - 50, W - 2 * M - 140, 46, 8)
        c.setFillColor(GREY); c.setFont("Body", 9); c.drawString(M + 36, y2 - 18, "Work:")
        c.setStrokeColor(INK); c.setLineWidth(1.5); c.rect(W - M - 56, y - 46, 46, 46)
        c.setFillColor(GREY); c.setFont("Body", 8.5); c.drawCentredString(W - M - 33, y - 56, "letter")
        if key:
            c.setFillColor(KEYRED); c.setFont("BodyB", 11); c.drawString(M + 70, y2 - 18, a)
            c.setFont("Fredoka", 28); c.drawCentredString(W - M - 33, y - 34, dict(bank)[a])
        y = min(y2 - 58, y - 64)
    y -= 4
    c.setFillColor(b.t.dark); c.setFont("BodyB", 12); c.drawString(M, y, "Answer bank"); y -= 8
    cols = 4; cw = (W - 2 * M) / cols
    for k, (ans, L) in enumerate(bank):
        x = M + (k % cols) * cw; yy = y - (k // cols) * 34
        c.setFillColor(b.t.light); c.setStrokeColor(b.t.primary); c.roundRect(x + 3, yy - 30, cw - 6, 28, 6, fill=1)
        c.setFillColor(INK); c.setFont("BodyB", 12); c.drawString(x + 12, yy - 20, ans)
        c.setFillColor(b.t.primary); c.setFont("Fredoka", 15); c.drawRightString(x + cw - 14, yy - 21, L)
    y -= ((len(bank) + cols - 1) // cols) * 34 + 14
    c.setFillColor(INK); c.setFont("BodyB", 13); c.drawString(M, y, "Code word:  " + ("_____  " * len(word)))
    if key: c.setFillColor(KEYRED); c.drawString(M + 100, y + 4, "   ".join(word) + "   (" + word + ")")
    assert y > 50, (name, y)


def escape(b):
    b.cover(["5 locks", "code words", "Grade 6 math", "answer key"])
    b.guide("A last-week escape challenge for Grade 6. Teams solve five \"locks\". Each lock's answers spell a code word: JOY, SNOW, GIFT, "
            "STAR and BREAK. Students record each word on the Escape Log; when all five are correct, the class has unlocked winter break!",
            [("log", "Escape Log (one per team)"), ("locks", "Locks 1-5"), ("cert", "Escape certificate"), ("keys", "Answer keys"), ("terms", "Terms of use")],
            [("Setup", "Print one set of locks per team (or post each lock at a station). Teams of 3-4, about 45-60 minutes. Check code words "
              "at your desk before a team moves on, or put each next lock in an envelope labelled with the code word."),
             ("Hints", "Give each team two hint passes. Answer banks include decoys, so a wrong answer won't spell a word."),
             ("Topics", "Fractions, percents, integers and the coordinate plane, patterns and equations, mean and range, unit rates and area.")],
            "Ontario Mathematics, Grade 6: B1.3, B1.6, B2.3, B2.5, B2.9, B2.12, C1.3, C2.2, C2.3, C2.4, D1.5, E1.3, E2.4.")
    b.page("log"); y = b.header("Escape Log", "Team record sheet"); c = b.c
    c.setFont("BodyB", 12); c.setFillColor(INK); c.drawString(M, y, "Team name: ________________________________"); y -= 30
    for name, word, *_ in LOCKS:
        c.setStrokeColor(b.t.primary); c.setLineWidth(1.5); c.roundRect(M, y - 70, W - 2 * M, 66, 12)
        c.setFillColor(b.t.primary); c.setFont("Fredoka", 16); c.drawString(M + 16, y - 26, name)
        for k in range(len(word)): c.setStrokeColor(INK); c.rect(M + 300 + k * 42, y - 60, 34, 38)
        c.setFillColor(GREY); c.setFont("Body", 9.5); c.drawString(M + 16, y - 50, "Teacher check: ______")
        y -= 80
    for lk in LOCKS: lock_page(b, lk, False)
    b.page("cert", footer=False); c = b.c
    c.setFillColor(b.t.primary); c.rect(0, 0, W, H, stroke=0, fill=1); c.setFillColor(white); c.roundRect(36, 36, W - 72, H - 72, 24, stroke=0, fill=1)
    star(c, W / 2, H - 150, 54); c.setFillColor(b.t.dark); c.setFont("Fredoka", 44); c.drawCentredString(W / 2, H - 260, "Escape Complete!")
    c.setFillColor(INK); c.setFont("Body", 16); c.drawCentredString(W / 2, H - 310, "Team")
    c.line(130, H - 370, W - 130, H - 370)
    c.drawCentredString(W / 2, H - 410, "cracked all five locks and unlocked winter break!")
    for fn, x in [(lambda X: gift(c, X, 160, 90), 170), (lambda X: ornament(c, X, 160, 90), W / 2), (lambda X: candy_cane(c, X - 20, 160, 100), W - 170)]: fn(x)
    for lk in LOCKS: lock_page(b, lk, True)
    b.terms()


if __name__ == "__main__":
    a = Book("CLASSROOM-Winter-Would-You-Rather-Grades-3-6", "Winter Would You Rather", "Discussion Cards + Opinion Writing",
             "Grades 3-6", "frost_kids", christmas_scene, badge_line="NO PREP  •  PRINT & GO  •  DISCUSSION + WRITING")
    print(a.build(wyr), a.page_count)
    e = Book("CLASSROOM-Grade-6-Holiday-Math-Escape", "Holiday Math Escape", "5 Locks to Unlock Winter Break", "Grade 6",
             "christmas", christmas_scene)
    print(e.build(escape), e.page_count)
