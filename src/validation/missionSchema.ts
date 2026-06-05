import { MissionFormData } from '../types/mission.types';

export function validateMissionForm(form: MissionFormData): string | null {
  if (!form.name.trim())
    return 'Nome da missão é obrigatório.';

  if (form.name.trim().length < 3)
    return 'Nome deve ter ao menos 3 caracteres.';

  if (!Number.isFinite(form.crewCount) || form.crewCount < 1 || form.crewCount > 10)
    return 'Tripulação deve ser entre 1 e 10.';

  if (!Number.isFinite(form.orbital.altitude) || form.orbital.altitude < 200 || form.orbital.altitude > 600)
    return 'Altitude deve ser entre 200 e 600 km.';

  if (!Number.isFinite(form.orbital.inclination) || form.orbital.inclination < 0 || form.orbital.inclination > 180)
    return 'Inclinação deve ser entre 0° e 180°.';

  if (!Number.isFinite(form.orbital.velocity) || form.orbital.velocity <= 0)
    return 'Velocidade orbital deve ser um valor positivo.';

  return null;
}