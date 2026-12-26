from html.parser import HTMLParser
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]


class Inspector(HTMLParser):
    def __init__(self):
        super().__init__()
        self.refs = []
        self.ids = []
        self.anchors = []

    def handle_starttag(self, tag, attrs):
        attrs = dict(attrs)
        if 'id' in attrs:
            self.ids.append(attrs['id'])
        for key in ('href', 'src'):
            value = attrs.get(key, '')
            if value.startswith('#'):
                if len(value) > 1:
                    self.anchors.append(value[1:])
            elif value and not value.startswith(('http://', 'https://', 'mailto:')):
                self.refs.append(value)


def main():
    inspector = Inspector()
    inspector.feed((ROOT / 'index.html').read_text(encoding='utf-8'))

    if len(inspector.ids) != len(set(inspector.ids)):
        raise SystemExit('IDs HTML dupliqués')

    missing_anchors = [anchor for anchor in inspector.anchors if anchor not in inspector.ids]
    if missing_anchors:
        raise SystemExit(f'Ancres HTML manquantes : {missing_anchors}')

    for ref in inspector.refs:
        target = (ROOT / ref).resolve()
        if not target.exists():
            raise SystemExit(f'Référence locale manquante : {ref}')

    print(
        f'HTML vérifié : {len(inspector.ids)} IDs uniques, '
        f'{len(inspector.anchors)} ancres et {len(inspector.refs)} références locales valides'
    )


if __name__ == '__main__':
    main()
