"""OMML (Word equation) -> LaTeX converter for the Storm Theory reading room."""
import re
from lxml import etree

M = "{http://schemas.openxmlformats.org/officeDocument/2006/math}"
W = "{http://schemas.openxmlformats.org/wordprocessingml/2006/main}"

def ln(e):
    return etree.QName(e).localname

SYMBOLS = {
    "−": "-", "–": "-", "×": r"\times ", "⋅": r"\cdot ", "·": r"\cdot ",
    "→": r"\to ", "⇒": r"\Rightarrow ", "⇔": r"\Leftrightarrow ", "←": r"\leftarrow ",
    "≤": r"\le ", "≥": r"\ge ", "≠": r"\ne ", "≡": r"\equiv ", "≈": r"\approx ", "∼": r"\sim ",
    "≪": r"\ll ", "≫": r"\gg ", "±": r"\pm ", "∓": r"\mp ", "∞": r"\infty ",
    "∇": r"\nabla ", "∂": r"\partial ", "ℏ": r"\hbar ", "∑": r"\sum ", "∫": r"\int ",
    "′": "'", "″": "''",
    "α": r"\alpha ", "β": r"\beta ", "γ": r"\gamma ", "δ": r"\delta ", "ε": r"\varepsilon ", "ζ": r"\zeta ",
    "η": r"\eta ", "θ": r"\theta ", "κ": r"\kappa ", "λ": r"\lambda ", "μ": r"\mu ", "ν": r"\nu ",
    "ξ": r"\xi ", "π": r"\pi ", "ρ": r"\rho ", "σ": r"\sigma ", "τ": r"\tau ", "φ": r"\varphi ",
    "χ": r"\chi ", "ψ": r"\psi ", "ω": r"\omega ", "Γ": r"\Gamma ", "Δ": r"\Delta ", "Θ": r"\Theta ",
    "Λ": r"\Lambda ", "Ξ": r"\Xi ", "Π": r"\Pi ", "Σ": r"\Sigma ", "Φ": r"\Phi ", "Ψ": r"\Psi ", "Ω": r"\Omega ",
    "{": r"\{", "}": r"\}", "%": r"\%", "&": r"\&", "#": r"\#", "$": r"\$", "_": r"\_",
    "\u03d5": r"\phi ", "\u221d": r"\propto ", "\u2223": "|", "\u2225": r"\|", "\u2272": r"\lesssim ",
    "\u2273": r"\gtrsim ", "\u2299": r"\odot ", "\u22ef": r"\cdots ", "\u25a1": r"\square ",
    "\u27e8": r"\langle ", "\u27e9": r"\rangle ", "\u2061": "", "\u2009": r"\,", "\u2003": r"\quad ",
    "\u2002": r"\;",
}
FUNCS = {"exp", "log", "ln", "sin", "cos", "tan", "lim", "max", "min", "det"}
DELIM = {"(": "(", ")": ")", "[": "[", "]": "]", "{": r"\{", "}": r"\}", "|": "|",
         "‖": r"\|", "⟨": r"\langle ", "〉": r"\rangle ", "": "."}

unknown = set()

def text_tokens(t, upright=False, script=False, bolditalic=False):
    """Convert a math run's text to LaTeX."""
    out = []
    i = 0
    n = len(t)
    while i < n:
        ch = t[i]
        if ch.isspace():
            j = i
            while j < n and t[j].isspace():
                j += 1
            run = j - i
            # English parenthetical remark, e.g. "(in observable effect)"
            m = re.match(r"\(([A-Za-z][A-Za-z /,'-]*[A-Za-z])\)", t[j:])
            if m and " " in m.group(1):
                out.append(r"\qquad\text{(" + m.group(1) + ")}")
                i = j + m.end()
                continue
            if run >= 3:
                out.append(r"\qquad ")
            i = j
            continue
        if ch.isalpha() or ch in "ℏ":
            j = i
            while j < n and (t[j].isalpha() or t[j] in "ℏ"):
                j += 1
            word = t[i:j]
            if word in FUNCS:
                out.append("\\" + word + " ")
            elif upright and len(word) > 1 and word.isascii():
                out.append(r"\mathrm{" + word + "}")
            elif script:
                out.append(r"\mathcal{" + word + "}")
            elif bolditalic:
                out.append(r"\boldsymbol{" + "".join(SYMBOLS.get(c, c) for c in word) + "}")
            else:
                for c in word:
                    if c in SYMBOLS:
                        out.append(SYMBOLS[c])
                    elif ord(c) > 127 and c not in "ℏ":
                        unknown.add(c)
                        out.append(c)
                    else:
                        out.append(c)
                out.append(" ") if word[-1] in SYMBOLS else None
            i = j
            continue
        if ch in SYMBOLS:
            out.append(SYMBOLS[ch])
        elif ch in "<>|*+-=/(),.;:![]'0123456789":
            out.append(ch)
        else:
            if ord(ch) > 127:
                unknown.add(ch)
            out.append(ch)
        i += 1
    return "".join(out)

def run_props(r):
    upright = script = bi = False
    bold = nor = False
    rpr = r.find(M + "rPr")
    if rpr is not None:
        s = rpr.find(M + "sty")
        if s is not None:
            v = s.get(M + "val")
            if v == "p":
                upright = True
            elif v == "bi":
                bi = True
            elif v == "b":
                bold = True
        s = rpr.find(M + "scr")
        if s is not None and s.get(M + "val") == "script":
            script = True
        if rpr.find(M + "nor") is not None:
            upright = True
            nor = True
    wrpr = r.find(W + "rPr")
    if wrpr is not None:
        it = wrpr.find(W + "i")
        if it is not None and it.get(W + "val") in ("0", "false"):
            upright = True
    return upright, script, bi, bold, nor

def nor_text(t):
    """A normal-text (m:nor) math run -> \\text{...}, keeping edge spaces."""
    if not t.strip("\u2009 \u00a0"):
        return r"\," if "\u2009" in t else " "
    lead = " " if t[:1].isspace() else ""
    trail = " " if t[-1:].isspace() else ""
    core = t.strip().replace("\u2009", " ")
    core = core.replace("\\", r"\textbackslash ").replace("{", r"\{").replace("}", r"\}")
    return lead + r"\text{" + core + "}" + trail

def children(el):
    return "".join(conv(k) for k in el if ln(k) not in ("ctrlPr",) and not ln(k).endswith("Pr"))

def grp(el):
    return "{" + children(el) + "}"

def conv(el):
    name = ln(el)
    if name in ("oMath", "oMathPara", "e", "num", "den", "sub", "sup", "deg", "lim", "fName"):
        return children(el)
    if name == "r":
        t = ""
        for k in el:
            if ln(k) == "t":
                t += k.text or ""
        up, sc, bi, bold, nor = run_props(el)
        if nor and any(c.isalpha() for c in t):
            return nor_text(t)
        if nor and "\u2009" in t:
            return r"\,"
        out = text_tokens(t, up, sc, bi)
        if bold and any(c.isalpha() for c in t):
            return r"\mathbf{" + out.strip() + "}"
        return out
    if name == "sSub":
        return children(el.find(M + "e")) + "_" + grp(el.find(M + "sub"))
    if name == "sSup":
        return children(el.find(M + "e")) + "^" + grp(el.find(M + "sup"))
    if name == "sSubSup":
        return children(el.find(M + "e")) + "_" + grp(el.find(M + "sub")) + "^" + grp(el.find(M + "sup"))
    if name == "f":
        pr = el.find(M + "fPr")
        ty = None
        if pr is not None and pr.find(M + "type") is not None:
            ty = pr.find(M + "type").get(M + "val")
        num, den = children(el.find(M + "num")), children(el.find(M + "den"))
        if ty == "lin":
            return "{" + num + "}/{" + den + "}"
        if ty == "noBar":
            return r"\genfrac{}{}{0pt}{}{" + num + "}{" + den + "}"
        return r"\frac{" + num + "}{" + den + "}"
    if name == "rad":
        pr = el.find(M + "radPr")
        hide = pr is not None and pr.find(M + "degHide") is not None and pr.find(M + "degHide").get(M + "val") not in ("0", "false")
        deg = el.find(M + "deg")
        body = children(el.find(M + "e"))
        if hide or deg is None or not children(deg).strip():
            return r"\sqrt{" + body + "}"
        return r"\sqrt[" + children(deg) + "]{" + body + "}"
    if name == "d":
        pr = el.find(M + "dPr")
        b, e, sep = "(", ")", "|"
        if pr is not None:
            if pr.find(M + "begChr") is not None:
                b = pr.find(M + "begChr").get(M + "val")
            if pr.find(M + "endChr") is not None:
                e = pr.find(M + "endChr").get(M + "val")
            if pr.find(M + "sepChr") is not None:
                sep = pr.find(M + "sepChr").get(M + "val")
        inner = (DELIM.get(sep, sep)).join(children(x) for x in el.findall(M + "e"))
        lb, rb = DELIM.get(b, b), DELIM.get(e, e)
        if lb == "." and rb == ".":
            return inner
        return r"\left" + lb + " " + inner + r" \right" + rb + " "
    if name == "nary":
        pr = el.find(M + "naryPr")
        ch = "∫"
        hide_sub = hide_sup = False
        if pr is not None:
            c = pr.find(M + "chr")
            if c is not None:
                ch = c.get(M + "val")
            hs = pr.find(M + "subHide")
            hide_sub = hs is not None and hs.get(M + "val") not in ("0", "false")
            hs = pr.find(M + "supHide")
            hide_sup = hs is not None and hs.get(M + "val") not in ("0", "false")
        op = {"∑": r"\sum", "∫": r"\int", "∏": r"\prod", "∮": r"\oint"}.get(ch, ch)
        s = op
        sub, sup = el.find(M + "sub"), el.find(M + "sup")
        if not hide_sub and sub is not None and children(sub).strip():
            s += "_" + grp(sub)
        if not hide_sup and sup is not None and children(sup).strip():
            s += "^" + grp(sup)
        return s + " " + children(el.find(M + "e"))
    if name == "limLow":
        base = children(el.find(M + "e")).replace("\u2061", "").strip()
        lim = children(el.find(M + "lim"))
        if base in ("\\lim", "lim"):
            base = r"\lim"
        return base + "_{" + lim + "} "
    if name == "limUpp":
        base = children(el.find(M + "e")).replace("\u2061", "").strip()
        return base + "^{" + children(el.find(M + "lim")) + "} "
    if name == "acc":
        pr = el.find(M + "accPr")
        ch = "̂"
        if pr is not None and pr.find(M + "chr") is not None:
            ch = pr.find(M + "chr").get(M + "val")
        cmd = {"̂": r"\hat", "\u02c6": r"\hat", "~": r"\tilde", "˜": r"\tilde", "̄": r"\bar", "\u02c9": r"\bar",
               "˙": r"\dot", "\u0307": r"\dot", "\u0308": r"\ddot", "¨": r"\ddot", "→": r"\vec"}.get(ch, r"\hat")
        return cmd + "{" + children(el.find(M + "e")) + "}"
    if name.endswith("Pr") or name in ("ctrlPr",):
        return ""
    if name == "br":
        return ""
    unknown.add("ELEM:" + name)
    return children(el)

def omml_to_latex(om):
    s = conv(om)
    s = re.sub(r"\s+", " ", s).strip()
    return s
