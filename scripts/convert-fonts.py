"""Run in isolated fonttools[woff]==4.61.1 / brotli==1.2.0 / zopfli==0.4.3 environment."""
from pathlib import Path
from fontTools.ttLib import TTFont
import hashlib, json, sys
import fontTools, brotli

assert fontTools.__version__ == '4.61.1'
assert brotli.__version__ == '1.2.0'

root = Path(__file__).resolve().parents[1]
source = root / '.cache/font-research/adwaita-fonts-51.0/mono'
target = root / 'public/fonts/adwaita-mono'
results = []
for name in ('Regular', 'Italic', 'Bold', 'BoldItalic'):
    original = source / f'AdwaitaMono-{name}.ttf'
    output = target / f'AdwaitaMono-{name}.woff2'
    font = TTFont(original, recalcTimestamp=False)
    before = {t: font[t].compile(font) for t in font.keys() if t != 'GlyphOrder'}
    if '--verify-only' not in sys.argv:
        font.flavor = 'woff2'
        font.save(output, reorderTables=False)
    restored = TTFont(output, recalcTimestamp=False)
    # WOFF2 legitimately rewrites glyph storage/head adjustment, not font identity or layout.
    for table in ('cmap', 'name', 'hhea', 'hmtx', 'maxp', 'OS/2', 'post', 'GSUB', 'GPOS', 'GDEF', 'cvt ', 'fpgm', 'prep'):
        if table in font:
            assert before[table] == restored[table].compile(restored), (name, table)
    assert font.getGlyphOrder() == restored.getGlyphOrder()
    for field in ('unitsPerEm', 'xMin', 'yMin', 'xMax', 'yMax', 'macStyle'):
        assert getattr(font['head'], field) == getattr(restored['head'], field), (name, field)
    for glyph in font.getGlyphOrder():
        original_glyph, restored_glyph = font['glyf'][glyph], restored['glyf'][glyph]
        for index in range(2):
            assert original_glyph.getCoordinates(font['glyf'])[index] == restored_glyph.getCoordinates(restored['glyf'])[index], (name, glyph, index)
        original_flags = original_glyph.getCoordinates(font['glyf'])[2]
        restored_flags = restored_glyph.getCoordinates(restored['glyf'])[2]
        # WOFF2 stores overlapSimple once per glyph. Non-first copies are reserved,
        # and Chromium OTS rejects them in an untransformed WOFF2 glyf stream.
        assert len(original_flags) == len(restored_flags)
        assert all((a & ~0x40) == (b & ~0x40) for a, b in zip(original_flags, restored_flags)), (name, glyph, 'point semantics')
        if original_glyph.numberOfContours > 0 and original_flags:
            assert original_flags[0] & 0x40 == restored_flags[0] & 0x40, (name, glyph, 'overlap semantics')
        if hasattr(original_glyph, 'program'):
            assert original_glyph.program.getBytecode() == restored_glyph.program.getBytecode(), (name, glyph, 'instructions')
    results.append({'style': name, 'originalBytes': original.stat().st_size,
                    'woff2Bytes': output.stat().st_size,
                    'originalSha256': hashlib.sha256(original.read_bytes()).hexdigest(),
                    'woff2Sha256': hashlib.sha256(output.read_bytes()).hexdigest(),
                    'glyphs': len(font.getGlyphOrder()), 'tablesVerified': True})
(root/'docs/reports/v0.1.3-font-conversion.json').write_text(json.dumps(results, indent=2))
print(json.dumps(results, indent=2))
