#!/usr/bin/env python3
"""סרטון אנימציה לשיר הילדים "כוכב קטן" (לחן עממי - Twinkle Twinkle Little Star).

מייצר מנגינה מסונתזת + אנימציה עם מילים בעברית (קריוקי), ומחבר הכל ל-MP4.
שימוש:  python3 make_video.py   ->  kochav_katan.mp4
"""
import math, os, random, subprocess, wave
import numpy as np
from PIL import Image, ImageDraw, ImageFont, ImageFilter

HERE = os.path.dirname(os.path.abspath(__file__))
W, H, FPS = 1280, 720, 30
BPM = 96
BEAT = 60.0 / BPM
SR = 44100
FONT = "/usr/share/fonts/truetype/freefont/FreeSansBold.ttf"

# ---------------------------------------------------------------- המוזיקה
# MIDI: C4=60
N = dict(C=60, D=62, E=64, F=65, G=67, A=69, B=71)
LINE_A1 = [N['C'], N['C'], N['G'], N['G'], N['A'], N['A'], N['G']]
LINE_A2 = [N['F'], N['F'], N['E'], N['E'], N['D'], N['D'], N['C']]
LINE_B = [N['G'], N['G'], N['F'], N['F'], N['E'], N['E'], N['D']]
DUR = [1, 1, 1, 1, 1, 1, 2]  # שש רבעים וחצי = 8 פעימות לשורה
CH = {'C': [48, 52, 55], 'F': [41, 45, 48], 'G': [43, 47, 50]}
CHORDS = {'A1': ['C', 'C', 'F', 'C'], 'A2': ['F', 'C', 'G', 'C'], 'B': ['C', 'F', 'C', 'G']}
MEL = {'A1': LINE_A1, 'A2': LINE_A2, 'B': LINE_B}

VERSE1 = ["כוכב קטן מנצנץ", "מי אתה? אני שואל",
          "שם למעלה בשמיים", "כמו יהלום ברקיע",
          "כוכב קטן מנצנץ", "מי אתה? אני שואל"]
VERSE2 = ["כשהשמש שוקעת", "והלילה כבר מגיע",
          "אז אתה מאיר לנו", "נצנוץ קטן כל הלילה",
          "כוכב קטן מנצנץ", "מי אתה? אני שואל"]
FORM = ['A1', 'A2', 'B', 'B', 'A1', 'A2']

# מבנה השיר: (סוג השורה, מילים או None לנגינה בלבד, מקטע)
SECTIONS = [('A2', None, 'intro')]
SECTIONS += [(f, l, 'v1') for f, l in zip(FORM, VERSE1)]
SECTIONS += [('B', None, 'inter')]
SECTIONS += [(f, l, 'v2') for f, l in zip(FORM, VERSE2)]
SECTIONS += [('A1', None, 'outro'), ('A2', None, 'outro')]
LINE_SEC = 8 * BEAT
TOTAL = len(SECTIONS) * LINE_SEC + 2.0  # שתי שניות זנב


def mtof(m):
    return 440.0 * 2 ** ((m - 69) / 12)


def bell(freq, dur, amp):
    t = np.arange(int(SR * dur)) / SR
    env = np.exp(-t * 3.2) * np.minimum(1, t / 0.005)
    s = (np.sin(2 * np.pi * freq * t) + 0.35 * np.sin(2 * np.pi * 2 * freq * t) * np.exp(-t * 6)
         + 0.12 * np.sin(2 * np.pi * 3.01 * freq * t) * np.exp(-t * 9))
    return amp * env * s


def soft(freq, dur, amp):
    t = np.arange(int(SR * dur)) / SR
    env = np.minimum(1, t / 0.03) * np.exp(-t * 1.6)
    s = np.sin(2 * np.pi * freq * t) + 0.2 * np.sin(2 * np.pi * 2 * freq * t)
    return amp * env * s


def make_audio(path):
    out = np.zeros(int(SR * (TOTAL + 1)))

    def add(sig, start):
        i = int(start * SR)
        j = min(len(out), i + len(sig))
        out[i:j] += sig[:j - i]

    for k, (form, lyric, sec) in enumerate(SECTIONS):
        t0 = k * LINE_SEC
        mel_amp = 0.30 if lyric else 0.22
        tt = t0
        for note, d in zip(MEL[form], DUR):
            add(bell(mtof(note + 12), d * BEAT + 1.2, mel_amp), tt)
            tt += d * BEAT
        for c, ch in enumerate(CHORDS[form]):
            cs = t0 + c * 2 * BEAT
            add(soft(mtof(CH[ch][0] - 12), 2 * BEAT + 0.4, 0.22), cs)  # בס
            for a, nn in enumerate([CH[ch][1], CH[ch][2], CH[ch][1] + 12, CH[ch][2]]):
                add(soft(mtof(nn + 12), BEAT, 0.06), cs + a * BEAT / 2)  # ארפג'ו
        if sec == 'inter':  # צלצולי "שקיעה"
            for i in range(8):
                add(bell(mtof(84 + [0, 4, 7, 12][i % 4] - i), 1.5, 0.05), t0 + i * BEAT)
    # סיום: אקורד ארוך
    end = len(SECTIONS) * LINE_SEC
    for nn in [60, 64, 67, 72]:
        add(bell(mtof(nn + 12), 2.5, 0.12), end)
    # הד קטן
    d = int(0.23 * SR)
    rev = out.copy()
    rev[d:] += 0.25 * out[:-d]
    rev[2 * d:] += 0.12 * out[:-2 * d]
    rev /= np.max(np.abs(rev)) * 1.12
    pcm = (rev[:int(SR * TOTAL)] * 32767).astype(np.int16)
    stereo = np.repeat(pcm[:, None], 2, axis=1)
    with wave.open(path, 'wb') as w:
        w.setnchannels(2); w.setsampwidth(2); w.setframerate(SR)
        w.writeframes(stereo.tobytes())


# ---------------------------------------------------------------- גרפיקה
def gradient(top, bottom):
    a = np.linspace(0, 1, H)[:, None, None]
    arr = (np.array(top) * (1 - a) + np.array(bottom) * a).astype(np.uint8)
    return Image.fromarray(np.repeat(arr, W, axis=1), 'RGB')


SKY_NIGHT = gradient((10, 14, 52), (58, 40, 110))
SKY_SUNSET = gradient((70, 90, 190), (255, 160, 110))

rnd = random.Random(7)
STARS = [(rnd.uniform(0, W), rnd.uniform(0, H * 0.62), rnd.uniform(1.2, 3.2),
          rnd.uniform(0, 6.28), rnd.uniform(1.5, 4)) for _ in range(140)]


def star_points(cx, cy, r_out, r_in, rot=0.0):
    pts = []
    for i in range(10):
        r = r_out if i % 2 == 0 else r_in
        a = -math.pi / 2 + i * math.pi / 5 + rot
        pts.append((cx + r * math.cos(a), cy + r * math.sin(a)))
    return pts


def make_land():
    S = 2
    im = Image.new('RGBA', (W * S, H * S), (0, 0, 0, 0))
    d = ImageDraw.Draw(im)
    d.ellipse([-300 * S, 520 * S, 800 * S, 1100 * S], fill=(28, 70, 60))
    d.ellipse([500 * S, 560 * S, 1700 * S, 1150 * S], fill=(22, 58, 52))
    # בית קטן
    hx, hy = 930 * S, 470 * S
    d.rectangle([hx, hy, hx + 120 * S, hy + 100 * S], fill=(120, 70, 60))
    d.polygon([(hx - 15 * S, hy), (hx + 60 * S, hy - 60 * S), (hx + 135 * S, hy)], fill=(170, 60, 60))
    d.rectangle([hx + 45 * S, hy + 50 * S, hx + 75 * S, hy + 100 * S], fill=(70, 40, 30))
    d.rectangle([hx + 85 * S, hy + 20 * S, hx + 110 * S, hy + 45 * S], fill=(255, 220, 120))
    d.rectangle([hx + 10 * S, hy + 20 * S, hx + 35 * S, hy + 45 * S], fill=(255, 220, 120))
    # עצים
    for tx, sc in [(180, 1.0), (300, 0.75), (1150, 0.9)]:
        x, y = tx * S, int((560 if tx < 800 else 600) * S)
        d.rectangle([x - 8 * S * sc, y, x + 8 * S * sc, y + 50 * S * sc], fill=(80, 50, 35))
        d.ellipse([x - 45 * S * sc, y - 90 * S * sc, x + 45 * S * sc, y + 10 * S * sc], fill=(35, 95, 70))
    return im.resize((W, H), Image.LANCZOS)


LAND = make_land()


def make_moon():
    S = 4
    r = 55
    im = Image.new('RGBA', (r * 2 * S + 40, r * 2 * S + 40), (255, 245, 200, 0))
    m = Image.new('L', im.size, 0)
    dm = ImageDraw.Draw(m)
    dm.ellipse([20, 20, 20 + 2 * r * S, 20 + 2 * r * S], fill=255)
    dm.ellipse([20 + 38 * S, 20 - 10 * S, 20 + 38 * S + 2 * r * S, 20 + 2 * r * S - 10 * S], fill=0)
    im.paste((255, 245, 200, 255), (0, 0), m)
    im = im.resize((im.width // S, im.height // S), Image.LANCZOS)
    glow = im.filter(ImageFilter.GaussianBlur(14))
    out = Image.new('RGBA', im.size, (255, 245, 200, 0))
    out.alpha_composite(glow); out.alpha_composite(glow); out.alpha_composite(im)
    return out


MOON = make_moon()


def draw_character(t, beat_phase, blink, scale=1.0, sing=0.0):
    """הכוכב המחייך - מצויר ברזולוציה כפולה בשביל קצוות חלקים."""
    S = 2
    size = 420
    im = Image.new('RGBA', (size * S, size * S), (0, 0, 0, 0))
    d = ImageDraw.Draw(im)
    c = size * S / 2
    pulse = 1 + 0.05 * math.exp(-beat_phase * 4)
    R = 150 * S * scale * pulse
    rot = 0.08 * math.sin(t * 1.3)
    # הילה
    d.polygon(star_points(c, c, R * 1.12, R * 0.56, rot), fill=(255, 235, 140, 110))
    d.polygon(star_points(c, c, R, R * 0.48, rot), fill=(255, 214, 64), outline=(230, 150, 30))
    d.polygon(star_points(c - R * 0.06, c - R * 0.06, R * 0.72, R * 0.34, rot), fill=(255, 232, 110))
    # פנים
    ex, ey, er = R * 0.2, -R * 0.06, R * 0.075
    for sx in (-1, 1):
        x = c + sx * ex
        if blink:
            d.arc([x - er, c + ey - er, x + er, c + ey + er], 200, 340, fill=(60, 40, 20), width=int(4 * S))
        else:
            d.ellipse([x - er, c + ey - er * 1.3, x + er, c + ey + er * 1.3], fill=(60, 40, 20))
            d.ellipse([x - er * 0.2, c + ey - er * 0.9, x + er * 0.5, c + ey - er * 0.2], fill='white')
        d.ellipse([x + sx * R * 0.08 - R * 0.07, c + R * 0.09 - R * 0.04,
                   x + sx * R * 0.08 + R * 0.07, c + R * 0.09 + R * 0.04], fill=(255, 140, 120, 200))
    mw = R * 0.16
    if sing > 0.05:  # פה שר
        mh = R * 0.04 + R * 0.12 * sing
        d.ellipse([c - mw * 0.7, c + R * 0.12, c + mw * 0.7, c + R * 0.12 + mh], fill=(150, 50, 50))
    else:
        d.arc([c - mw, c + R * 0.02, c + mw, c + R * 0.22], 20, 160, fill=(60, 40, 20), width=int(4 * S))
    return im.resize((size, size), Image.LANCZOS)


_fonts = {}


def font(sz):
    if sz not in _fonts:
        _fonts[sz] = ImageFont.truetype(FONT, sz)
    return _fonts[sz]


def text_w(s, f):
    return f.getlength(s, direction='rtl')


def draw_rtl_words(d, words, cx, y, f, colors):
    """מצייר מילים מימין לשמאל, כל מילה בצבע משלה."""
    sp = f.getlength(' ')
    widths = [text_w(w, f) for w in words]
    total = sum(widths) + sp * (len(words) - 1)
    x = cx + total / 2
    for w, ww, col in zip(words, widths, colors):
        x -= ww
        d.text((x + 3, y + 3), w, font=f, fill=(0, 0, 0, 120), direction='rtl')
        d.text((x, y), w, font=f, fill=col, direction='rtl')
        x -= sp


def word_times(line):
    """זמני התחלה למילים לפי מספר אותיות, על פני 7 התווים של השורה."""
    words = line.split()
    lens = [max(2, len(w.replace('?', ''))) for w in words]
    tot = sum(lens)
    out, acc = [], 0
    for L in lens:
        out.append(acc / tot * 6 * BEAT)
        acc += L
    return words, out


def ease(x):
    x = max(0.0, min(1.0, x))
    return x * x * (3 - 2 * x)


def render_frame(t):
    k = min(int(t // LINE_SEC), len(SECTIONS) - 1)
    form, lyric, sec = SECTIONS[k]
    lt = t - k * LINE_SEC
    beat_phase = (t / BEAT) % 1.0

    # שמיים: שקיעה במעבר בין הבתים
    inter_start = SECTIONS.index(('B', None, 'inter')) * LINE_SEC
    sunset = 0.0
    if inter_start <= t < inter_start + 3 * LINE_SEC:
        x = (t - inter_start) / (3 * LINE_SEC)
        sunset = math.sin(math.pi * min(1, x * 1.6)) if x < 0.3125 else ease(1 - (x - 0.3125) / 0.6875)
    frame = Image.blend(SKY_NIGHT, SKY_SUNSET, sunset).convert('RGBA')
    d = ImageDraw.Draw(frame, 'RGBA')

    # שמש שוקעת
    if sunset > 0.01:
        sx = 1000
        sy = 260 + (t - inter_start) / (3 * LINE_SEC) * 450
        for r, a in [(120, 40), (90, 70), (65, 255)]:
            d.ellipse([sx - r, sy - r, sx + r, sy + r], fill=(255, 200, 80, int(a * sunset)))

    # כוכבים ברקע
    vis = 1 - sunset
    for (x, y, r, ph, sp) in STARS:
        a = int(255 * vis * (0.45 + 0.55 * (0.5 + 0.5 * math.sin(t * sp + ph))))
        rr = r * (0.8 + 0.3 * math.sin(t * sp + ph))
        d.ellipse([x - rr, y - rr, x + rr, y + rr], fill=(255, 255, 230, a))
        if r > 2.7:
            d.line([x - rr * 3, y, x + rr * 3, y], fill=(255, 255, 230, a // 2), width=1)
            d.line([x, y - rr * 3, x, y + rr * 3], fill=(255, 255, 230, a // 2), width=1)

    # ירח
    if vis > 0.02:
        m = MOON.copy()
        m.putalpha(m.getchannel('A').point(lambda v: int(v * vis)))
        frame.alpha_composite(m, (90, 60))

    # כוכב נופל כל 9 שניות
    st = t % 9.0
    if st < 1.0 and vis > 0.5:
        x0 = 300 + (int(t // 9) * 237) % 500
        px, py = x0 + st * 420, 60 + st * 160
        for i in range(14):
            q = i / 14
            d.ellipse([px - q * 120 - 3 + q * 2, py - q * 46 - 3 + q * 2,
                       px - q * 120 + 3 - q * 2, py - q * 46 + 3 - q * 2], fill=(255, 255, 255, int(230 * (1 - q))))

    frame.alpha_composite(LAND)

    # הדמות
    sing = 0.0
    if lyric:
        nb = lt / BEAT
        if nb < 7.6:
            sing = 0.5 + 0.5 * math.sin(nb * math.pi * 2) ** 2
    blink = (t % 3.7) < 0.12
    cx = 640 + 40 * math.sin(t * 0.7)
    cy = 250 + 18 * math.sin(t * 2 * math.pi / (2 * BEAT))
    intro_scale = ease(t / 2.0)
    outro_t = t - (len(SECTIONS) - 2) * LINE_SEC
    char = draw_character(t, beat_phase, blink, 0.25 + 0.75 * intro_scale, sing)
    frame.alpha_composite(char, (int(cx - 210), int(cy - 210)))

    # כותרות ומילים
    d = ImageDraw.Draw(frame, 'RGBA')
    if sec == 'intro':
        a = int(255 * ease(lt / 1.0) * ease((LINE_SEC - lt) / 0.8))
        f = font(96)
        tw = text_w("כוכב קטן", f)
        d.text((640 - tw / 2 + 4, 470 + 4), "כוכב קטן", font=f, fill=(0, 0, 0, a // 2), direction='rtl')
        d.text((640 - tw / 2, 470), "כוכב קטן", font=f, fill=(255, 225, 90, a), direction='rtl')
        f2 = font(36)
        s2 = "שיר ילדים עממי"
        d.text((640 - text_w(s2, f2) / 2, 590), s2, font=f2, fill=(255, 255, 255, a), direction='rtl')
    elif lyric:
        f = font(64)
        appear = ease(lt / 0.25)
        box_a = int(150 * appear)
        d.rounded_rectangle([140, 560, 1140, 680], radius=36, fill=(20, 10, 50, box_a),
                            outline=(255, 220, 120, box_a), width=3)
        words, wt = word_times(lyric)
        cols = []
        for w_start in wt:
            if lt >= w_start:
                cols.append((255, 215, 60, int(255 * appear)))
            else:
                cols.append((255, 255, 255, int(255 * appear)))
        draw_rtl_words(d, words, 640, 578, f, cols)
        # כדור קופץ מעל המילה הנוכחית
        cur = max(i for i, s in enumerate(wt) if lt >= s) if lt >= 0 else 0
        sp = f.getlength(' ')
        widths = [text_w(w, f) for w in words]
        total = sum(widths) + sp * (len(words) - 1)
        x = 640 + total / 2 - sum(widths[:cur]) - sp * cur - widths[cur] / 2
        nxt = wt[cur + 1] if cur + 1 < len(wt) else 6 * BEAT
        q = (lt - wt[cur]) / max(0.1, nxt - wt[cur])
        by = 548 - 40 * math.sin(math.pi * min(1, q))
        if lt < 7 * BEAT:
            d.polygon(star_points(x, by, 14, 6), fill=(255, 220, 80, 255), outline=(200, 120, 20))
    elif sec == 'inter':
        a = int(255 * ease(lt / 0.8) * ease((LINE_SEC - lt) / 0.8))
        f = font(48)
        s = "בית שני"
        d.text((640 - text_w(s, f) / 2, 600), s, font=f, fill=(255, 255, 255, a), direction='rtl')
    elif sec == 'outro':
        a = int(255 * ease((outro_t - 1.0) / 1.5))
        f = font(100)
        s = "לילה טוב!"
        tw = text_w(s, f)
        d.text((640 - tw / 2 + 4, 480 + 4), s, font=f, fill=(0, 0, 0, a // 2), direction='rtl')
        d.text((640 - tw / 2, 480), s, font=f, fill=(255, 225, 90, a), direction='rtl')

    # דעיכה בסוף
    end = len(SECTIONS) * LINE_SEC
    if t > end:
        fade = ease((t - end) / 2.0)
        frame = Image.blend(frame, Image.new('RGBA', (W, H), (0, 0, 0, 255)), fade)
    return frame.convert('RGB')


def main():
    wav = os.path.join(HERE, 'song.wav')
    out = os.path.join(HERE, 'kochav_katan.mp4')
    make_audio(wav)
    n = int(TOTAL * FPS)
    p = subprocess.Popen(['ffmpeg', '-y', '-loglevel', 'error',
                          '-f', 'rawvideo', '-pix_fmt', 'rgb24', '-s', f'{W}x{H}', '-r', str(FPS), '-i', '-',
                          '-i', wav, '-c:v', 'libx264', '-preset', 'medium', '-crf', '22',
                          '-pix_fmt', 'yuv420p', '-c:a', 'aac', '-b:a', '160k', '-shortest',
                          '-movflags', '+faststart', out], stdin=subprocess.PIPE)
    for i in range(n):
        p.stdin.write(render_frame(i / FPS).tobytes())
        if i % 300 == 0:
            print(f'{i}/{n}', flush=True)
    p.stdin.close(); p.wait()
    os.remove(wav)
    print('done:', out)


if __name__ == '__main__':
    import sys
    if len(sys.argv) > 1 and sys.argv[1] == 'preview':
        for ts in map(float, sys.argv[2:]):
            render_frame(ts).save(os.path.join(HERE, f'preview_{ts:05.1f}.png'))
    else:
        main()
