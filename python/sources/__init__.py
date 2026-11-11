"""Adaptadores de fonte. SOURCES (env) escolhe quais rodam; padrão jobspy_indeed,remotive,arbeitnow."""
from .adzuna import Adzuna
from .arbeitnow import Arbeitnow
from .jobspy_indeed import JobspyIndeed
from .jooble import Jooble
from .remotive import Remotive

REGISTRY = {cls.name: cls for cls in (JobspyIndeed, Remotive, Arbeitnow, Adzuna, Jooble)}
DEFAULT = 'jobspy_indeed,remotive,arbeitnow'


def load(spec):
    """Retorna (ativas, avisos). Desconhecidas e sem chave ficam fora e geram aviso."""
    active, notes = [], []
    for name in [n.strip().lower() for n in (spec or DEFAULT).split(',') if n.strip()]:
        cls = REGISTRY.get(name)
        if not cls:
            notes.append(f'fonte desconhecida ignorada: {name}')
        elif not cls().enabled():
            notes.append(f'fonte {name} desligada: chave ausente (não testada)')
        else:
            active.append(cls())
    return active, notes
