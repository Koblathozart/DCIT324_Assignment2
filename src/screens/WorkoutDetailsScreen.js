import React, { useState } from 'react';
import {
  StyleSheet,
  Text,
  View,
  Image,
  ScrollView,
  TouchableOpacity,
  SafeAreaView,
  StatusBar,
  Platform,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';

/**
 * Workout Details Screen
 * 
 * Receives `workout` data via route params (route.params.workout).
 * Interactive state: `isCompleted` toggling between "Start Workout" and "Completed".
 */
export default function WorkoutDetailsScreen({ route, navigation }) {
  const { workout } = route.params || {};

  // Task Requirement 6: Button state toggling between "Start Workout" and "Completed"
  const [isCompleted, setIsCompleted] = useState(false);
  const [isFavorite, setIsFavorite] = useState(false);

  if (!workout) {
    return (
      <SafeAreaView style={styles.errorContainer}>
        <Text style={styles.errorText}>Workout details not found.</Text>
        <TouchableOpacity style={styles.backBtn} onPress={() => navigation.goBack()}>
          <Text style={styles.backBtnText}>Go Back</Text>
        </TouchableOpacity>
      </SafeAreaView>
    );
  }

  const handleToggleCompletion = () => {
    setIsCompleted((prev) => !prev);
  };

  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" translucent backgroundColor="transparent" />
      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {/* Hero Image Section */}
        <View style={styles.heroContainer}>
          <Image
            source={{ uri: workout.image }}
            style={styles.heroImage}
            resizeMode="cover"
          />
          <View style={styles.heroOverlay} />

          {/* Navigation Top Header */}
          <SafeAreaView style={styles.topHeader}>
            <TouchableOpacity
              style={styles.headerIconBtn}
              onPress={() => navigation.goBack()}
              accessibilityLabel="Go back to workouts list"
            >
              <Ionicons name="chevron-back" size={24} color="#0F172A" />
            </TouchableOpacity>

            <TouchableOpacity
              style={styles.headerIconBtn}
              onPress={() => setIsFavorite(!isFavorite)}
              accessibilityLabel="Toggle favourite"
            >
              <Ionicons
                name={isFavorite ? 'heart' : 'heart-outline'}
                size={22}
                color={isFavorite ? '#EF4444' : '#0F172A'}
              />
            </TouchableOpacity>
          </SafeAreaView>

          {/* Hero Content Overlay */}
          <View style={styles.heroContent}>
            <View style={styles.badgeRow}>
              <View style={styles.categoryPill}>
                <Text style={styles.categoryPillText}>{workout.category}</Text>
              </View>
              {workout.level && (
                <View style={styles.levelPill}>
                  <Text style={styles.levelPillText}>{workout.level}</Text>
                </View>
              )}
            </View>
            <Text style={styles.heroTitle}>{workout.title}</Text>
          </View>
        </View>

        {/* Details Content Card */}
        <View style={styles.detailsCard}>
          {/* Quick Metrics Grid */}
          <View style={styles.metricsGrid}>
            <View style={styles.metricBox}>
              <Ionicons name="time-outline" size={22} color="#0EA5E9" />
              <Text style={styles.metricValue}>{workout.duration}</Text>
              <Text style={styles.metricLabel}>Duration</Text>
            </View>

            <View style={styles.metricDivider} />

            <View style={styles.metricBox}>
              <Ionicons name="flame-outline" size={22} color="#F97316" />
              <Text style={styles.metricValue}>{workout.calories}</Text>
              <Text style={styles.metricLabel}>Est. Burn</Text>
            </View>

            <View style={styles.metricDivider} />

            <View style={styles.metricBox}>
              <Ionicons name="fitness-outline" size={22} color="#6366F1" />
              <Text style={styles.metricValue}>
                {workout.exercises ? workout.exercises.length : 0}
              </Text>
              <Text style={styles.metricLabel}>Exercises</Text>
            </View>
          </View>

          {/* Description Section */}
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Overview</Text>
            <Text style={styles.descriptionText}>{workout.description}</Text>
          </View>

          {/* Equipment & Target Muscles */}
          {workout.targetMuscles && (
            <View style={styles.section}>
              <Text style={styles.sectionTitle}>Target Muscles</Text>
              <View style={styles.tagWrap}>
                {workout.targetMuscles.map((muscle, idx) => (
                  <View key={idx} style={styles.tagChip}>
                    <Ionicons name="body-outline" size={14} color="#475569" />
                    <Text style={styles.tagChipText}>{muscle}</Text>
                  </View>
                ))}
              </View>
            </View>
          )}

          {/* Exercises Breakdown Routine */}
          {workout.exercises && workout.exercises.length > 0 && (
            <View style={styles.section}>
              <Text style={styles.sectionTitle}>Exercise Routine</Text>
              {workout.exercises.map((ex, index) => (
                <View key={index} style={styles.exerciseItem}>
                  <View style={styles.exerciseIndexBadge}>
                    <Text style={styles.exerciseIndexText}>{index + 1}</Text>
                  </View>
                  <View style={styles.exerciseInfo}>
                    <Text style={styles.exerciseName}>{ex.name}</Text>
                    <Text style={styles.exerciseMeta}>
                      {ex.sets} • {ex.reps}
                    </Text>
                  </View>
                  <Ionicons name="checkmark-circle-outline" size={22} color="#CBD5E1" />
                </View>
              ))}
            </View>
          )}
        </View>
      </ScrollView>

      {/* Interactive Action Button Bar */}
      <SafeAreaView style={styles.bottomBarContainer}>
        <TouchableOpacity
          style={[
            styles.actionButton,
            isCompleted ? styles.completedBtn : styles.startBtn,
          ]}
          activeOpacity={0.85}
          onPress={handleToggleCompletion}
          accessibilityRole="button"
          accessibilityLabel={isCompleted ? 'Mark as incomplete' : 'Start workout'}
        >
          <Ionicons
            name={isCompleted ? 'checkmark-circle' : 'play-circle'}
            size={24}
            color="#FFFFFF"
            style={styles.actionBtnIcon}
          />
          <Text style={styles.actionBtnText}>
            {isCompleted ? 'Completed' : 'Start Workout'}
          </Text>
        </TouchableOpacity>
      </SafeAreaView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F8FAFC',
  },
  scrollContent: {
    paddingBottom: 110,
  },
  errorContainer: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 20,
  },
  errorText: {
    fontSize: 16,
    color: '#64748B',
    marginBottom: 16,
  },
  backBtn: {
    backgroundColor: '#0F172A',
    paddingHorizontal: 20,
    paddingVertical: 10,
    borderRadius: 8,
  },
  backBtnText: {
    color: '#FFFFFF',
    fontWeight: '600',
  },
  heroContainer: {
    height: 310,
    width: '100%',
    position: 'relative',
  },
  heroImage: {
    width: '100%',
    height: '100%',
  },
  heroOverlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(15, 23, 42, 0.45)',
  },
  topHeader: {
    position: 'absolute',
    top: Platform.OS === 'android' ? 36 : 10,
    left: 20,
    right: 20,
    flexDirection: 'row',
    justifyContent: 'space-between',
    zIndex: 10,
  },
  headerIconBtn: {
    width: 42,
    height: 42,
    borderRadius: 21,
    backgroundColor: 'rgba(255, 255, 255, 0.9)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  heroContent: {
    position: 'absolute',
    bottom: 24,
    left: 20,
    right: 20,
  },
  badgeRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
  },
  categoryPill: {
    backgroundColor: '#6366F1',
    paddingHorizontal: 12,
    paddingVertical: 4,
    borderRadius: 12,
    marginRight: 8,
  },
  categoryPillText: {
    color: '#FFFFFF',
    fontSize: 12,
    fontWeight: '700',
  },
  levelPill: {
    backgroundColor: 'rgba(255, 255, 255, 0.25)',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 12,
  },
  levelPillText: {
    color: '#FFFFFF',
    fontSize: 12,
    fontWeight: '600',
  },
  heroTitle: {
    fontSize: 26,
    fontWeight: '800',
    color: '#FFFFFF',
    lineHeight: 32,
  },
  detailsCard: {
    backgroundColor: '#F8FAFC',
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    marginTop: -20,
    paddingHorizontal: 20,
    paddingTop: 24,
  },
  metricsGrid: {
    flexDirection: 'row',
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 16,
    alignItems: 'center',
    justifyContent: 'space-around',
    borderWidth: 1,
    borderColor: '#E2E8F0',
    marginBottom: 24,
  },
  metricBox: {
    alignItems: 'center',
    flex: 1,
  },
  metricValue: {
    fontSize: 16,
    fontWeight: '700',
    color: '#0F172A',
    marginTop: 6,
  },
  metricLabel: {
    fontSize: 12,
    color: '#64748B',
    marginTop: 2,
  },
  metricDivider: {
    width: 1,
    height: 36,
    backgroundColor: '#E2E8F0',
  },
  section: {
    marginBottom: 24,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: '#0F172A',
    marginBottom: 10,
  },
  descriptionText: {
    fontSize: 15,
    color: '#475569',
    lineHeight: 23,
  },
  tagWrap: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  tagChip: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#E2E8F0',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 20,
    gap: 6,
  },
  tagChipText: {
    fontSize: 13,
    fontWeight: '600',
    color: '#475569',
  },
  exerciseItem: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    borderRadius: 14,
    padding: 14,
    marginBottom: 10,
    borderWidth: 1,
    borderColor: '#E2E8F0',
  },
  exerciseIndexBadge: {
    width: 30,
    height: 30,
    borderRadius: 15,
    backgroundColor: '#F1F5F9',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 14,
  },
  exerciseIndexText: {
    fontSize: 13,
    fontWeight: '700',
    color: '#0F172A',
  },
  exerciseInfo: {
    flex: 1,
  },
  exerciseName: {
    fontSize: 15,
    fontWeight: '600',
    color: '#0F172A',
  },
  exerciseMeta: {
    fontSize: 13,
    color: '#64748B',
    marginTop: 2,
  },
  bottomBarContainer: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    backgroundColor: '#FFFFFF',
    paddingHorizontal: 20,
    paddingTop: 12,
    paddingBottom: Platform.OS === 'ios' ? 24 : 16,
    borderTopWidth: 1,
    borderTopColor: '#E2E8F0',
  },
  actionButton: {
    height: 54,
    borderRadius: 16,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  },
  startBtn: {
    backgroundColor: '#0F172A',
  },
  completedBtn: {
    backgroundColor: '#10B981',
  },
  actionBtnIcon: {
    marginRight: 8,
  },
  actionBtnText: {
    color: '#FFFFFF',
    fontSize: 17,
    fontWeight: '700',
    letterSpacing: 0.3,
  },
});
