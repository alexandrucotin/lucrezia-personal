import * as migration_20261109_153446_iniziale from './20261109_153446_iniziale';
import * as migration_20261109_154627_foto_su_r2 from './20261109_154627_foto_su_r2';
import * as migration_20261109_161606_bozze_ordine_testo_ricco from './20261109_161606_bozze_ordine_testo_ricco';
import * as migration_20261109_162513_personalizzazione from './20261109_162513_personalizzazione';
import * as migration_20261223_104115_sezione_pricelabs from './20261223_104115_sezione_pricelabs';
import * as migration_20261223_104139_ordine_pricelabs from './20261223_104139_ordine_pricelabs';

export const migrations = [
  {
    up: migration_20261109_153446_iniziale.up,
    down: migration_20261109_153446_iniziale.down,
    name: '20261109_153446_iniziale',
  },
  {
    up: migration_20261109_154627_foto_su_r2.up,
    down: migration_20261109_154627_foto_su_r2.down,
    name: '20261109_154627_foto_su_r2',
  },
  {
    up: migration_20261109_161606_bozze_ordine_testo_ricco.up,
    down: migration_20261109_161606_bozze_ordine_testo_ricco.down,
    name: '20261109_161606_bozze_ordine_testo_ricco',
  },
  {
    up: migration_20261109_162513_personalizzazione.up,
    down: migration_20261109_162513_personalizzazione.down,
    name: '20261109_162513_personalizzazione',
  },
  {
    up: migration_20261223_104115_sezione_pricelabs.up,
    down: migration_20261223_104115_sezione_pricelabs.down,
    name: '20261223_104115_sezione_pricelabs',
  },
  {
    up: migration_20261223_104139_ordine_pricelabs.up,
    down: migration_20261223_104139_ordine_pricelabs.down,
    name: '20261223_104139_ordine_pricelabs'
  },
];
