
import React, { useEffect, useLayoutEffect, useState } from 'react';

import {
  View,
  Pressable,
  ScrollView,
  Text as RNText,
  TextInput,
  StyleSheet,
} from 'react-native';

import { SafeAreaView } from 'react-native-safe-area-context';
import { useNavigation } from '@react-navigation/native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';

import { terms, cats, catIcons, C } from './data';
import { useStore } from './store';
import { useLanguage } from './context/LanguageContext';

// ------------------------------------
// GLOBAL TEXT COMPONENT
// ------------------------------------

function Text({ style, ...props }) {
  const { language } = useLanguage();
  const flatStyle = StyleSheet.flatten(style) || {};
  const weight = String(flatStyle.fontWeight || '');

  const isBold = [
    'bold',
    '600',
    '700',
    '800',
    '900',
  ].includes(weight);

  const fontFamily =
    language === 'km'
      ? isBold
        ? 'BattambangBold'
        : 'Battambang'
      : undefined;

  return (
    <RNText
      {...props}
      style={[
        fontFamily ? { fontFamily } : undefined,
        style,
      ]}
    />
  );
}

// ------------------------------------
// LOCALIZED EXTRA TEXT
// ------------------------------------

const extra = {
  km: {
    all: 'ទាំងអស់',
    termsFound: 'ពាក្យដែលបានរកឃើញ',
    noTerms: 'រកមិនឃើញពាក្យទេ',
    tryAgain: 'សូមសាកល្បងពាក្យផ្សេងទៀត',
    savedDescription: 'ពាក្យដែលអ្នកបានរក្សាទុកនៅទីនេះ',
    saveDescription: 'រក្សាទុកពាក្យដើម្បីមើលនៅពេលក្រោយ',
    guest: 'អ្នកសិក្សា',
    localStorage: 'ទិន្នន័យរបស់អ្នកត្រូវបានរក្សាទុកក្នុងឧបករណ៍នេះ',
    progress: 'វឌ្ឍនភាពការសិក្សា',
    explored: 'ពាក្យដែលបានស្វែងយល់',
    keepGoing: 'បន្តស្វែងយល់ពាក្យបច្ចេកវិទ្យាបន្ថែមទៀត',
    recent: 'សកម្មភាពថ្មីៗ',
    noRecent: 'មិនទាន់មានសកម្មភាពថ្មីៗទេ',
    openTerm: 'បើកពាក្យបច្ចេកវិទ្យាដើម្បីមើលនៅទីនេះ',
    term: 'ពាក្យ',
    chooseLanguage: 'ជ្រើសរើសភាសា',
    simple: 'ការពន្យល់ងាយៗ',
    practical: 'ឧទាហរណ៍ជាក់ស្តែង',
    related: 'ពាក្យដែលទាក់ទង',
    saved: 'បានរក្សាទុកក្នុងចំណូលចិត្ត',
    save: 'រក្សាទុកក្នុងចំណូលចិត្ត',
    notFound: 'រកមិនឃើញពាក្យនេះទេ',
    notAvailable: 'ពាក្យបច្ចេកវិទ្យានេះមិនទាន់មានទេ',
    languageCount: '៣ ភាសា',
    welcome: 'សូមស្វាគមន៍មកកាន់ TechLex',
    favoritesCount: 'ចំនួនពាក្យចំណូលចិត្ត',
    privacy: 'មិនចាំបាច់បង្កើតគណនីទេ។ ចំណូលចិត្ត និងសកម្មភាពរបស់អ្នកត្រូវបានរក្សាទុកក្នុងឧបករណ៍នេះ។',
    category: [
      'កម្មវិធី',
      'មូលដ្ឋានទិន្នន័យ',
      'AI និងការរៀនរបស់ម៉ាស៊ីន',
      'អភិវឌ្ឍន៍គេហទំព័រ',
      'អភិវឌ្ឍន៍កម្មវិធីទូរស័ព្ទ',
      'សន្តិសុខសាយប័រ',
      'វិស្វកម្មកម្មវិធី',
      'កុំព្យូទ័រលើពពក',
      'បណ្តាញកុំព្យូទ័រ',
      'ប្រព័ន្ធប្រតិបត្តិការ',
      'វិទ្យាសាស្ត្រទិន្នន័យ',
      'DevOps និងឧបករណ៍',
      'ស្ថាបត្យកម្មកុំព្យូទ័រ',
      'ក្បួនដោះស្រាយ និងរចនាសម្ព័ន្ធទិន្នន័យ',
      'UI/UX និងការរចនា',
    ],
  },

  en: {
    all: 'All',
    termsFound: 'terms found',
    noTerms: 'No terms found',
    tryAgain: 'Try another keyword or category.',
    savedDescription: 'Your saved technical terms in one place.',
    saveDescription: 'Save a term to find it here later.',
    guest: 'Guest Learner',
    localStorage: 'Your learning stays on this device.',
    progress: 'Your progress',
    explored: 'Terms explored',
    keepGoing: 'Keep exploring to discover more technical terms.',
    recent: 'Recent Activity',
    noRecent: 'No recent activity',
    openTerm: 'Open a technical term to see it here.',
    term: 'Term',
    chooseLanguage: 'Choose language',
    simple: 'In simple words',
    practical: 'Practical example',
    related: 'Related terms',
    saved: 'Saved to Favorites',
    save: 'Save to Favorites',
    notFound: 'Term not found',
    notAvailable: 'This technical term is not available.',
    languageCount: '3 Languages',
    welcome: 'Welcome to TechLex',
    favoritesCount: 'Favorite terms',
    privacy: 'No account required. Your favorites and activity are stored locally on your device.',
    category: cats,
  },

  fr: {
    all: 'Tout',
    termsFound: 'termes trouvés',
    noTerms: 'Aucun terme trouvé',
    tryAgain: 'Essayez un autre mot-clé ou une catégorie.',
    savedDescription: 'Vos termes techniques enregistrés.',
    saveDescription: 'Enregistrez un terme pour le retrouver ici.',
    guest: 'Apprenant invité',
    localStorage: 'Votre apprentissage reste sur cet appareil.',
    progress: 'Votre progression',
    explored: 'Termes explorés',
    keepGoing: 'Continuez à découvrir de nouveaux termes techniques.',
    recent: 'Activité récente',
    noRecent: 'Aucune activité récente',
    openTerm: 'Ouvrez un terme technique pour le voir ici.',
    term: 'Terme',
    chooseLanguage: 'Choisir une langue',
    simple: 'En termes simples',
    practical: 'Exemple pratique',
    related: 'Termes associés',
    saved: 'Enregistré dans les favoris',
    save: 'Ajouter aux favoris',
    notFound: 'Terme introuvable',
    notAvailable: 'Ce terme technique est indisponible.',
    languageCount: '3 langues',
    welcome: 'Bienvenue sur TechLex',
    favoritesCount: 'Termes favoris',
    privacy: 'Aucun compte requis. Vos favoris et activités sont enregistrés sur cet appareil.',
    category: [
      'Programmation',
      'Base de données',
      'IA et apprentissage automatique',
      'Développement Web',
      'Développement mobile',
      'Cybersécurité',
      'Génie logiciel',
      'Informatique en nuage',
      'Réseaux',
      'Systèmes d’exploitation',
      'Science des données',
      'DevOps et outils',
      'Architecture informatique',
      'Algorithmes et structures de données',
      'UI/UX et design',
    ],
  },
};

// ------------------------------------
// REUSABLE COMPONENTS
// ------------------------------------

const Screen = ({ title, right, children }) => (
  <SafeAreaView edges={['top']} style={s.screen}>
    <View style={s.header}>
      <Text style={s.headerTitle}>{title}</Text>
      {right}
    </View>

    <ScrollView
      keyboardShouldPersistTaps="handled"
      showsVerticalScrollIndicator={false}
      contentContainerStyle={s.content}
    >
      {children}
    </ScrollView>
  </SafeAreaView>
);

const Section = ({ title, right }) => (
  <View style={s.sectionHeader}>
    <Text style={s.sectionTitle}>{title}</Text>
    {right}
  </View>
);

const EmptyState = ({ icon, title, description }) => (
  <View style={s.empty}>
    <Ionicons name={icon} size={42} color={C.primary} />
    <Text style={s.emptyTitle}>{title}</Text>
    <Text style={s.emptyText}>{description}</Text>
  </View>
);

const Chip = ({ title, active, onPress }) => (
  <Pressable
    onPress={onPress}
    style={[s.chip, active && s.activeChip]}
  >
    <Text style={[s.chipText, active && { color: C.primary }]}>
      {title}
    </Text>
  </Pressable>
);

const ProgressBar = ({ value }) => (
  <View style={s.progressTrack}>
    <View
      style={[
        s.progressFill,
        { width: `${Math.max(0, Math.min(1, value)) * 100}%` },
      ]}
    />
  </View>
);

const TermRow = ({ term }) => {
  const navigation = useNavigation();
  const { view } = useStore();

  return (
    <Pressable
      style={s.termRow}
      onPress={() => {
        view(term.id);
        navigation.navigate('Detail', { id: term.id });
      }}
    >
      <View style={s.termAvatar}>
        <Text style={s.avatarText}>
          {term.name.slice(0, 3)}
        </Text>
      </View>

      <View style={{ flex: 1 }}>
        <Text style={s.termName}>{term.name}</Text>
        <Text style={s.termSubtitle} numberOfLines={2}>
          {term.full}
        </Text>
      </View>

      <Ionicons name="chevron-forward" size={20} color={C.sub} />
    </Pressable>
  );
};

// ------------------------------------
// HOME SCREEN
// ------------------------------------

export function Home({ navigation }) {
  const { t, language } = useLanguage();
  const words = extra[language] || extra.km;

  return (
    <Screen
      title="TechLex"
      right={
        <View style={s.languageBadge}>
          <Text style={s.languageBadgeText}>
            {words.languageCount}
          </Text>
        </View>
      }
    >
      <Text style={s.welcome}>{t.welcome}</Text>

      <Pressable
        style={s.searchBox}
        onPress={() => navigation.navigate('Explore')}
      >
        <Ionicons name="search" size={22} color={C.sub} />
        <Text style={s.searchPlaceholder}>{t.search}</Text>
        <Ionicons
          name="arrow-forward-circle"
          size={23}
          color={C.primary}
        />
      </Pressable>

      <LinearGradient
        colors={['#123B9C', '#3B82F6']}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        style={s.hero}
      >
        <View style={{ flex: 1 }}>
          <Text style={s.heroTitle}>TechLex</Text>
          <Text style={s.heroSubtitle}>{t.tagline}</Text>

          <Text style={s.heroSmall}>
            Khmer · English · French
          </Text>

          <Pressable
            style={s.heroButton}
            onPress={() => navigation.navigate('Explore')}
          >
            <Text style={s.heroButtonText}>{t.explore}</Text>
            <Ionicons
              name="arrow-forward"
              size={16}
              color={C.primary}
            />
          </Pressable>
        </View>

        <Ionicons name="book-outline" size={75} color="#FFFFFF" />
      </LinearGradient>

      <Section
        title={t.categories}
        right={
          <Pressable onPress={() => navigation.navigate('Explore')}>
            <Text style={s.seeAll}>{t.seeAll}</Text>
          </Pressable>
        }
      />

      <View style={s.categoryGrid}>
        {cats.slice(0, 6).map((category, index) => (
          <Pressable
            key={category}
            style={s.categoryCard}
            onPress={() =>
              navigation.navigate('Explore', { cat: category })
            }
          >
            <Ionicons
              name={catIcons[index]}
              size={25}
              color={C.primary}
            />

            <Text style={s.categoryName}>
              {words.category[index] || category}
            </Text>
          </Pressable>
        ))}
      </View>

      <Section title={t.popularTerms} />

      {terms.slice(0, 5).map((term) => (
        <TermRow key={term.id} term={term} />
      ))}
    </Screen>
  );
}

// ------------------------------------
// EXPLORE & SEARCH
// ------------------------------------

export function Explore({ route }) {
  const { t, language } = useLanguage();
  const words = extra[language] || extra.km;

  const [query, setQuery] = useState('');
  const [category, setCategory] = useState(null);

  useEffect(() => {
    if (route.params?.cat) {
      setCategory(route.params.cat);
    }
  }, [route.params?.cat]);

  const results = terms.filter((term) => {
    const matchesCategory = !category || term.cat === category;

    const searchableText = [
      term.name,
      term.full,
      term.cat,
      term.def,
      term.simple,
      term.km,
      term.fr,
      term.kmDef,
      term.frDef,
      term.kmSimple,
      term.frSimple,
    ]
      .filter(Boolean)
      .join(' ')
      .toLowerCase();

    const matchesQuery = searchableText.includes(
      query.trim().toLowerCase()
    );

    return matchesCategory && matchesQuery;
  });

  return (
    <Screen title={t.explore}>
      <View style={s.searchBox}>
        <Ionicons name="search" size={22} color={C.sub} />

        <TextInput
          style={[
            s.searchInput,
            language === 'km' && { fontFamily: 'Battambang' },
          ]}
          placeholder={t.search}
          placeholderTextColor={C.sub}
          value={query}
          onChangeText={setQuery}
          autoCapitalize="none"
        />

        {query.length > 0 && (
          <Pressable onPress={() => setQuery('')}>
            <Ionicons name="close-circle" size={21} color={C.sub} />
          </Pressable>
        )}
      </View>

      <Section title={t.categories} />


      <View style={{ marginBottom: 12 }}>
        <Chip
          title={words.all}
          active={category === null}
          onPress={() => setCategory(null)}
        />
      </View>

      <View style={s.categoryGrid}>
        {cats.map((item, index) => (
          <Pressable
            key={item}
            style={[
              s.categoryCard,
              category === item && {
                backgroundColor: C.container,
              },
            ]}
            onPress={() => setCategory(item)}
          >
            <Ionicons
              name={catIcons[index]}
              size={25}
              color={C.primary}
            />

            <Text style={s.categoryName}>
              {words.category[index] || item}
            </Text>
          </Pressable>
        ))}
      </View>


      <Section title={`${results.length} ${words.termsFound}`} />

      {results.length === 0 ? (
        <EmptyState
          icon="search-outline"
          title={t.noResults}
          description={words.tryAgain}
        />
      ) : (
        results.map((term) => (
          <TermRow key={term.id} term={term} />
        ))
      )}
    </Screen>
  );
}

// ------------------------------------
// TERM DETAILS
// ------------------------------------

export function Detail({ route, navigation }) {
  const term = terms.find((item) => item.id === route.params?.id);

  const store = useStore();
  const { t, language } = useLanguage();

  const words = extra[language] || extra.km;

  const favorite = term ? store.isFav(term.id) : false;

  useLayoutEffect(() => {
    if (!term) return;

    navigation.setOptions({
      title: t.definition,
      headerRight: () => (
        <Pressable
          onPress={() => store.toggleFav(term.id)}
          hitSlop={12}
        >
          <Ionicons
            name={favorite ? 'bookmark' : 'bookmark-outline'}
            size={24}
            color={C.primary}
          />
        </Pressable>
      ),
    });
  }, [navigation, term, favorite, store, t]);

  if (!term) {
    return (
      <SafeAreaView style={s.screen}>
        <EmptyState
          icon="alert-circle-outline"
          title={words.notFound}
          description={words.notAvailable}
        />
      </SafeAreaView>
    );
  }

  const definitions = {
    en: {
      name: term.name,
      translation: term.full,
      definition: term.def,
      simple: term.simple,
    },
    km: {
      name: term.km || term.name,
      translation: term.name,
      definition: term.kmDef || term.km || 'មិនទាន់មាននិយមន័យជាភាសាខ្មែរទេ។',
      simple: term.kmSimple || term.simple,
    },
    fr: {
      name: term.fr || term.name,
      translation: term.name,
      definition: term.frDef || term.fr || 'Définition française à venir.',
      simple: term.frSimple || term.simple,
    },
  };

  const current = definitions[language] || definitions.km;

  const InfoCard = ({ title, children, icon }) => (
    <View style={s.infoCard}>
      <View style={s.infoHeading}>
        <Ionicons name={icon} size={19} color={C.primary} />
        <Text style={s.infoTitle}>{title}</Text>
      </View>

      <Text style={s.infoText}>
        {children || '—'}
      </Text>
    </View>
  );

  return (
    <SafeAreaView style={s.screen} edges={['bottom']}>
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ padding: 18, paddingBottom: 110 }}
      >
        <View style={s.detailCategory}>
          <Text style={s.detailCategoryText}>
            {term.cat}
          </Text>
        </View>

        <Text style={s.detailName}>{current.name}</Text>
        <Text style={s.detailFull}>{term.full}</Text>

        <InfoCard title={words.term} icon="book-outline">
          {current.name}
        </InfoCard>

        <InfoCard title={t.translation} icon="language-outline">
          {current.translation}
        </InfoCard>

        <InfoCard title={t.definition} icon="document-text-outline">
          {current.definition}
        </InfoCard>

        <InfoCard title={words.simple} icon="bulb-outline">
          {current.simple}
        </InfoCard>

        <InfoCard title={words.practical} icon="code-slash-outline">
          {term.example}
        </InfoCard>

        <Section title={words.related} />

        <View style={s.relatedContainer}>
          {term.related?.map((id) => {
            const related = terms.find((item) => item.id === id);

            if (!related) return null;

            return (
              <Pressable
                key={id}
                style={s.relatedChip}
                onPress={() => {
                  store.view(related.id);
                  navigation.push('Detail', { id: related.id });
                }}
              >
                <Text style={s.relatedText}>
                  {related.name}
                </Text>

                <Ionicons
                  name="arrow-forward"
                  size={14}
                  color={C.primary}
                />
              </Pressable>
            );
          })}
        </View>
      </ScrollView>

      <Pressable
        style={s.saveButton}
        onPress={() => store.toggleFav(term.id)}
      >
        <Ionicons
          name={favorite ? 'bookmark' : 'bookmark-outline'}
          size={21}
          color="#FFFFFF"
        />

        <Text style={s.saveButtonText}>
          {favorite ? words.saved : words.save}
        </Text>
      </Pressable>
    </SafeAreaView>
  );
}

// ------------------------------------
// FAVORITES
// ------------------------------------

export function Favorites() {
  const store = useStore();
  const { t, language } = useLanguage();

  const words = extra[language] || extra.km;

  const favorites = terms.filter((term) => store.isFav(term.id));

  return (
    <Screen title={t.favorites}>
      <Text style={s.welcome}>{words.savedDescription}</Text>

      {favorites.length === 0 ? (
        <EmptyState
          icon="bookmark-outline"
          title={t.noFavorites}
          description={words.saveDescription}
        />
      ) : (
        <>
          <Text style={s.resultCount}>
            {favorites.length} {words.termsFound}
          </Text>

          {favorites.map((term) => (
            <TermRow key={term.id} term={term} />
          ))}
        </>
      )}
    </Screen>
  );
}

// ------------------------------------
// PROFILE / MY LEARNING
// ------------------------------------

export function Profile({ navigation }) {
  const store = useStore();

  const {
    language,
    changeLanguage,
    availableLanguages,
    t,
  } = useLanguage();

  const words = extra[language] || extra.km;

  const favorites = terms.filter((term) => store.isFav(term.id));

  const recent = (store.recent || [])
    .map((id) => terms.find((term) => term.id === id))
    .filter(Boolean);

  const viewed = store.viewed || [];

  const progress = terms.length
    ? Math.min(viewed.length / terms.length, 1)
    : 0;

  return (
    <Screen title={t.profile}>
      <View style={s.profileCard}>
        <View style={s.profileAvatar}>
          <Ionicons name="person" size={30} color="#FFFFFF" />
        </View>

        <View style={{ flex: 1 }}>
          <Text style={s.profileTitle}>{words.guest}</Text>
          <Text style={s.profileSubtitle}>
            {words.localStorage}
          </Text>
        </View>

        <Ionicons
          name="phone-portrait-outline"
          size={23}
          color={C.primary}
        />
      </View>

      <Section title={words.progress} />

      <View style={s.statsRow}>
        <View style={s.statCard}>
          <Ionicons name="book-outline" size={24} color={C.primary} />
          <Text style={s.statNumber}>{viewed.length}</Text>
          <Text style={s.statLabel}>{words.explored}</Text>
        </View>

        <View style={s.statCard}>
          <Ionicons name="bookmark-outline" size={24} color={C.primary} />
          <Text style={s.statNumber}>{favorites.length}</Text>
          <Text style={s.statLabel}>{t.favorites}</Text>
        </View>
      </View>

      <View style={s.infoCard}>
        <View style={s.infoHeading}>
          <Ionicons name="trending-up-outline" size={20} color={C.primary} />
          <Text style={s.infoTitle}>{words.explored}</Text>
        </View>

        <Text style={s.progressLabel}>
          {viewed.length} / {terms.length}
        </Text>

        <ProgressBar value={progress} />

        <Text style={s.smallNote}>
          {words.keepGoing}
        </Text>
      </View>

      <Section
        title={t.favorites}
        right={
          <Pressable onPress={() => navigation.navigate('Favorites')}>
            <Text style={s.seeAll}>{t.seeAll}</Text>
          </Pressable>
        }
      />

      {favorites.length === 0 ? (
        <Text style={s.smallNote}>{t.noFavorites}</Text>
      ) : (
        <ScrollView horizontal showsHorizontalScrollIndicator={false}>
          {favorites.map((term) => (
            <Pressable
              key={term.id}
              style={s.favoriteCard}
              onPress={() =>
                navigation.navigate('Detail', { id: term.id })
              }
            >
              <Ionicons name="bookmark" size={19} color={C.primary} />
              <Text style={s.termName}>{term.name}</Text>
              <Text style={s.smallNote}>{term.cat}</Text>
            </Pressable>
          ))}
        </ScrollView>
      )}

      <Section title={t.language} />

      <View style={s.infoCard}>
        <Text style={s.infoTitle}>{t.selectLanguage}</Text>

        <View style={s.languageSelector}>
          {availableLanguages.map((item) => (
            <Pressable
              key={item.code}
              onPress={() => changeLanguage(item.code)}
              style={[
                s.languageOption,
                language === item.code && s.selectedLanguage,
              ]}
            >
              <Text
                style={[
                  s.languageOptionText,
                  language === item.code && { color: C.primary },
                ]}
              >
                {item.flag} {item.name}
              </Text>
            </Pressable>
          ))}
        </View>
      </View>

      <Section title={t.recentTerms} />

      {recent.length === 0 ? (
        <EmptyState
          icon="time-outline"
          title={words.noRecent}
          description={words.openTerm}
        />
      ) : (
        recent.map((term) => (
          <TermRow key={term.id} term={term} />
        ))
      )}

      <View style={s.privacyNote}>
        <Ionicons
          name="shield-checkmark-outline"
          size={20}
          color={C.primary}
        />

        <Text style={s.privacyText}>
          {words.privacy}
        </Text>
      </View>
    </Screen>
  );
}

// ------------------------------------
// STYLES
// ------------------------------------

const s = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: C.bg,
  },

  header: {
    minHeight: 58,
    paddingHorizontal: 18,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },

  headerTitle: {
    fontSize: 25,
    fontWeight: '800',
    color: C.text,
  },

  content: {
    padding: 18,
    paddingBottom: 35,
  },

  welcome: {
    fontSize: 15,
    color: C.sub,
    marginBottom: 15,
  },

  searchBox: {
    minHeight: 54,
    borderRadius: 16,
    backgroundColor: C.surf,
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 15,
    gap: 12,
    marginBottom: 14,
  },

  searchPlaceholder: {
    flex: 1,
    color: C.sub,
    fontSize: 14,
  },

  searchInput: {
    flex: 1,
    color: C.text,
    fontSize: 14,
    paddingVertical: 10,
  },

  hero: {
    minHeight: 170,
    borderRadius: 22,
    padding: 20,
    marginBottom: 15,
    flexDirection: 'row',
    alignItems: 'center',
    overflow: 'hidden',
  },

  heroTitle: {
    color: '#FFFFFF',
    fontSize: 29,
    fontWeight: '800',
  },

  heroSubtitle: {
    color: '#FFFFFF',
    fontSize: 14,
    marginTop: 4,
  },

  heroSmall: {
    color: '#DBEAFE',
    fontSize: 12,
    marginTop: 7,
  },

  heroButton: {
    alignSelf: 'flex-start',
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    paddingHorizontal: 13,
    paddingVertical: 9,
    marginTop: 13,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 7,
  },

  heroButtonText: {
    color: C.primary,
    fontWeight: '700',
    fontSize: 12,
  },

  sectionHeader: {
    minHeight: 48,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 10,
  },

  sectionTitle: {
    color: C.text,
    fontSize: 17,
    fontWeight: '700',
  },

  seeAll: {
    color: C.primary,
    fontSize: 13,
    fontWeight: '600',
  },

  categoryGrid: {
    width: '100%',
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    rowGap: 12,
  },

  categoryCard: {
    width: '31.5%',
    minHeight: 110,
    borderRadius: 18,
    backgroundColor: C.surf,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 8,
    paddingVertical: 12,
  },

  categoryName: {
    color: C.text,
    fontSize: 11,
    fontWeight: '600',
    textAlign: 'center',
    marginTop: 9,
    lineHeight: 19,
  },

  termRow: {
    minHeight: 68,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    paddingVertical: 9,
    borderBottomWidth: 1,
    borderBottomColor: C.outline,
  },

  termAvatar: {
    width: 44,
    height: 44,
    borderRadius: 14,
    backgroundColor: C.container,
    justifyContent: 'center',
    alignItems: 'center',
  },

  avatarText: {
    color: C.text,
    fontSize: 12,
    fontWeight: '800',
  },

  termName: {
    fontSize: 15,
    color: C.text,
    fontWeight: '700',
  },

  termSubtitle: {
    fontSize: 12,
    color: C.sub,
    marginTop: 3,
  },

  chip: {
    paddingHorizontal: 14,
    minHeight: 36,
    justifyContent: 'center',
    borderRadius: 20,
    borderWidth: 1,
    borderColor: C.outline,
    marginRight: 8,
  },

  activeChip: {
    backgroundColor: C.container,
    borderColor: C.container,
  },

  chipText: {
    color: C.sub,
    fontSize: 12,
    fontWeight: '600',
  },

  detailCategory: {
    alignSelf: 'flex-start',
    backgroundColor: C.container,
    paddingHorizontal: 12,
    paddingVertical: 7,
    borderRadius: 20,
  },

  detailCategoryText: {
    color: C.primary,
    fontWeight: '700',
    fontSize: 12,
  },

  detailName: {
    color: C.text,
    fontSize: 32,
    fontWeight: '800',
    marginTop: 15,
  },

  detailFull: {
    color: C.sub,
    fontSize: 14,
    lineHeight: 23,
    marginTop: 5,
  },

  languageSelector: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    backgroundColor: C.surf,
    padding: 5,
    borderRadius: 14,
    marginTop: 10,
  },

  languageOption: {
    flex: 1,
    minWidth: 85,
    paddingVertical: 11,
    alignItems: 'center',
    borderRadius: 11,
  },

  selectedLanguage: {
    backgroundColor: '#FFFFFF',
    elevation: 2,
  },

  languageOptionText: {
    color: C.sub,
    fontWeight: '600',
    fontSize: 12,
  },

  infoCard: {
    backgroundColor: C.surf,
    borderRadius: 17,
    padding: 16,
    marginTop: 13,
  },

  infoHeading: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 9,
    marginBottom: 10,
  },

  infoTitle: {
    color: C.primary,
    fontWeight: '800',
    fontSize: 13,
  },

  infoText: {
    color: C.text,
    fontSize: 15,
    lineHeight: 26,
  },

  relatedContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },

  relatedChip: {
    backgroundColor: C.container,
    paddingHorizontal: 12,
    paddingVertical: 9,
    borderRadius: 12,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 7,
  },

  relatedText: {
    color: C.primary,
    fontWeight: '700',
    fontSize: 12,
  },

  saveButton: {
    position: 'absolute',
    bottom: 15,
    left: 18,
    right: 18,
    minHeight: 54,
    backgroundColor: C.primary,
    borderRadius: 16,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 10,
    elevation: 5,
  },

  saveButtonText: {
    color: '#FFFFFF',
    fontSize: 15,
    fontWeight: '700',
  },

  empty: {
    alignItems: 'center',
    justifyContent: 'center',
    padding: 28,
    marginTop: 20,
  },

  emptyTitle: {
    color: C.text,
    fontWeight: '700',
    fontSize: 17,
    marginTop: 12,
    textAlign: 'center',
  },

  emptyText: {
    color: C.sub,
    textAlign: 'center',
    fontSize: 13,
    lineHeight: 22,
    marginTop: 7,
  },

  resultCount: {
    color: C.sub,
    fontSize: 13,
    marginBottom: 8,
  },

  languageBadge: {
    backgroundColor: C.container,
    paddingHorizontal: 11,
    paddingVertical: 7,
    borderRadius: 20,
  },

  languageBadgeText: {
    color: C.primary,
    fontSize: 11,
    fontWeight: '700',
  },

  profileCard: {
    backgroundColor: C.surf,
    borderRadius: 18,
    padding: 17,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 13,
  },

  profileAvatar: {
    width: 55,
    height: 55,
    borderRadius: 28,
    backgroundColor: C.primary,
    alignItems: 'center',
    justifyContent: 'center',
  },

  profileTitle: {
    color: C.text,
    fontWeight: '800',
    fontSize: 17,
  },

  profileSubtitle: {
    color: C.sub,
    fontSize: 11,
    marginTop: 4,
  },

  statsRow: {
    flexDirection: 'row',
    gap: 10,
  },

  statCard: {
    flex: 1,
    backgroundColor: C.surf,
    borderRadius: 16,
    padding: 16,
  },

  statNumber: {
    color: C.text,
    fontWeight: '800',
    fontSize: 29,
    marginTop: 9,
  },

  statLabel: {
    color: C.sub,
    fontSize: 12,
    marginTop: 3,
  },

  progressLabel: {
    color: C.text,
    fontSize: 13,
    fontWeight: '600',
  },

  progressTrack: {
    height: 9,
    borderRadius: 10,
    backgroundColor: C.container,
    overflow: 'hidden',
    marginTop: 9,
  },

  progressFill: {
    height: 9,
    backgroundColor: C.primary,
    borderRadius: 10,
  },

  smallNote: {
    color: C.sub,
    fontSize: 12,
    lineHeight: 21,
    marginTop: 8,
  },

  favoriteCard: {
    width: 140,
    minHeight: 105,
    backgroundColor: C.surf,
    borderRadius: 15,
    padding: 13,
    marginRight: 9,
    justifyContent: 'space-between',
  },

  privacyNote: {
    backgroundColor: C.surf,
    padding: 14,
    borderRadius: 15,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    marginTop: 22,
  },

  privacyText: {
    color: C.sub,
    fontSize: 11,
    lineHeight: 20,
    flex: 1,
  },
});
