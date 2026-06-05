import React, { useState } from 'react';
import {
  ScrollView, View, Text, TextInput,
  TouchableOpacity, StyleSheet, SafeAreaView, Alert,
} from 'react-native';
import { useMission }          from '../../src/context/MissionContext';
import { MissionFormData }     from '../../src/types/mission.types';
import { validateMissionForm } from '../../src/validation/missionSchema';
import { colors }              from '../../src/theme/colors';
import { spacing }             from '../../src/theme/spacing';
import { typography }          from '../../src/theme/typography';

export default function MissionScreen() {
  const { mission, updateMission } = useMission();

  const [name, setName]               = useState(mission.name);
  const [crewCount, setCrewCount]     = useState(String(mission.crewCount));
  const [altitude, setAltitude]       = useState(String(mission.orbital.altitude));
  const [inclination, setInclination] = useState(String(mission.orbital.inclination));
  const [status, setStatus]           = useState(mission.status);
  const [saving, setSaving]           = useState(false);

  async function handleSave() {
    const parsedCrew        = Number(crewCount);
    const parsedAltitude    = Number(altitude);
    const parsedInclination = Number(inclination);

    const form: MissionFormData = {
      name,
      status,
      crewCount: parsedCrew,
      orbital: {
        ...mission.orbital,
        altitude:    parsedAltitude,
        inclination: parsedInclination,
      },
    };

    const error = validateMissionForm(form);
    if (error) {
      Alert.alert('Dados inválidos', error);
      return;
    }

    setSaving(true);
    await updateMission(form);
    setSaving(false);
    Alert.alert('✅ Sucesso', 'Dados da missão atualizados.');
  }

  return (
    <SafeAreaView style={styles.safe}>
      <ScrollView contentContainerStyle={styles.scroll} showsVerticalScrollIndicator={false}>

        <Text style={styles.screenTitle}>📋 Dados da Missão</Text>

        <Field label="Nome da Missão *">
          <TextInput
            style={styles.input}
            value={name}
            onChangeText={setName}
            placeholderTextColor={colors.textDim}
            placeholder="Ex: Missão Centauri"
          />
        </Field>

        <Field label="Tripulação (1–10) *">
          <TextInput
            style={styles.input}
            value={crewCount}
            onChangeText={setCrewCount}
            keyboardType="numeric"
            placeholderTextColor={colors.textDim}
            placeholder="4"
          />
        </Field>

        <Field label="Altitude Orbital (200–600 km) *">
          <TextInput
            style={styles.input}
            value={altitude}
            onChangeText={setAltitude}
            keyboardType="numeric"
            placeholderTextColor={colors.textDim}
            placeholder="408"
          />
        </Field>

        <Field label="Inclinação (0°–180°) *">
          <TextInput
            style={styles.input}
            value={inclination}
            onChangeText={setInclination}
            keyboardType="numeric"
            placeholderTextColor={colors.textDim}
            placeholder="51.6"
          />
        </Field>

        <Field label="Status">
          <View style={styles.statusRow}>
            {(['ACTIVE', 'STANDBY', 'CRITICAL', 'OFFLINE'] as const).map(s => (
              <TouchableOpacity
                key={s}
                style={[styles.statusOption, status === s && styles.statusOptionActive]}
                onPress={() => setStatus(s)}
              >
                <Text style={[styles.statusOptionText, status === s && styles.statusOptionTextActive]}>
                  {s}
                </Text>
              </TouchableOpacity>
            ))}
          </View>
        </Field>

        <TouchableOpacity
          style={[styles.saveButton, saving && { opacity: 0.6 }]}
          onPress={handleSave}
          disabled={saving}
        >
          <Text style={styles.saveButtonText}>
            {saving ? 'Salvando...' : 'Salvar Alterações'}
          </Text>
        </TouchableOpacity>

      </ScrollView>
    </SafeAreaView>
  );
}

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <View style={styles.field}>
      <Text style={styles.fieldLabel}>{label}</Text>
      {children}
    </View>
  );
}

const styles = StyleSheet.create({
  safe:        { flex: 1, backgroundColor: colors.background },
  scroll:      { padding: spacing.md },
  screenTitle: {
    color: colors.textPrimary,
    fontSize: typography.xl,
    fontWeight: '700',
    marginBottom: spacing.lg,
  },
  field:      { marginBottom: spacing.md },
  fieldLabel: {
    color: colors.textSecondary,
    fontSize: typography.sm,
    marginBottom: spacing.xs,
    fontWeight: '600',
  },
  input: {
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 8,
    padding: spacing.md,
    color: colors.textPrimary,
    fontSize: typography.md,
  },
  statusRow: {
    flexDirection: 'row',
    gap: spacing.sm,
    flexWrap: 'wrap',
  },
  statusOption: {
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 6,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
  },
  statusOptionActive: {
    backgroundColor: colors.primaryDim,
    borderColor: colors.primary,
  },
  statusOptionText: {
    color: colors.textDim,
    fontSize: typography.xs,
    fontWeight: '700',
  },
  statusOptionTextActive: {
    color: colors.primary,
  },
  saveButton: {
    backgroundColor: colors.primary,
    borderRadius: 10,
    padding: spacing.md,
    alignItems: 'center',
    marginTop: spacing.lg,
  },
  saveButtonText: {
    color: '#fff',
    fontSize: typography.md,
    fontWeight: '700',
  },
});