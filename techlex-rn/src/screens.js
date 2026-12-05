
import React, {
  useEffect,
  useLayoutEffect,
  useState,
} from 'react';

import {
  View,
  Text,
  ScrollView,
  Pressable,
  TextInput,
  Alert,
  StyleSheet,
} from 'react-native';

import { SafeAreaView } from 'react-native-safe-area-context';
import { useNavigation } from '@react-navigation/native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';

import { terms, cats, catIcons, C } from './data';
import { useStore } from './store';
import { useLanguage } from '../../src/context/LanguageContext';

// Category translations
const categoryLabels = {
  km: {
    Programming: 'ការសរសេរកម្មវិធី',
    Database: 'មូលដ្ឋានទិន្នន័យ',
    'AI & ML': 'បញ្ញាសិប្បនិម្មិត និង Machine Learning',
    'Web Dev': 'ការអភិវឌ្ឍ Web',
    'Software Eng.': 'វិស្វកម្មកម្មវិធី',
    Cloud: 'Cloud Computing',
    Networking: 'បណ្ដាញកុំព្យូទ័រ',
    Security: 'សុវត្ថិភាព',
  },
  en: {},
  fr: {
    Programming: 'Programmation',
    Database: 'Base de données',
    'AI & ML': 'IA et apprentissage automatique',
    'Web Dev': 'Développement Web',
    'Software Eng.': 'Génie logiciel',
    Cloud: 'Informatique en nuage',
    Networking: 'Réseaux',
    Security: 'Sécurité',
  },
};

const categoryName = (name, language) =>
  categoryLabels[language]?.[name] || name;

const languageNames = {
  km: 'ខ្មែរ',
  en: 'English',
  fr: 'Français',
};

// Common components
const Screen = ({ title, right, children }) => (
  <SafeAreaView
    edges={['top']}
    style={{ flex: 1, backgroundColor: C.bg }}
  >
    <View style={s.bar}>
      <Text style={s.barT}>{title}</Text>
      {right}
    </View>

    <ScrollView
      keyboardShouldPersistTaps="handled"
      contentContainerStyle={{
        padding: 16,
        paddingBottom: 32,
      }}
    >
      {children}
    </ScrollView>
  </SafeAreaView>
);

const H = ({ t, right }) => (
  <View style={s.h}>
    <Text style={s.hT}>{t}</Text>
    {right}
  </View>
);

const Link = ({ t, onPress }) => (
  <Pressable
    onPress={onPress}
    style={{ minHeight: 44, justifyContent: 'center' }}
  >
    <Text style={{ color: C.primary, fontWeight: '600' }}>
      {t}
    </Text>
  </Pressable>
);

function TermRow({ t }) {
  const nav = useNavigation();
  const { view } = useStore();

  return (
    <Pressable
      style={s.row}
      onPress={() => {
        view(t.id);
        nav.navigate('Detail', { id: t.id });
      }}
    >
      <View style={s.avatar}>
        <Text style={{
          fontSize: 12,
          fontWeight: '700',
          color: C.text,
        }}>
          {t.name.slice(0, 3)}
        </Text>
      </View>

      <View style={{ flex: 1 }}>
        <Text style={s.rowT}>{t.name}</Text>
        <Text style={s.sub}>{t.full}</Text>
      </View>

      <Ionicons
        name="chevron-forward"
        size={20}
        color={C.sub}
      />
    </Pressable>
  );
}

const Bar = ({ p }) => (
  <View style={s.track}>
    <View
      style={[
        s.fill,
        { width: `${Math.round(p * 100)}%` },
      ]}
    />
  </View>
);

const Chip = ({ t, on, onPress }) => (
  <Pressable
    onPress={onPress}
    style={[
      s.chip,
      on && {
        backgroundColor: C.container,
        borderColor: C.container,
      },
    ]}
  >
    <Text style={{ color: C.text, fontWeight: '500' }}>
      {on ? '✓ ' : ''}{t}
    </Text>
  </Pressable>
);

const EmptyState = ({ icon, title, description }) => (
  <View style={s.empty}>
    <Ionicons name={icon} size={42} color={C.sub} />
    <Text style={s.emptyTitle}>{title}</Text>
    {description ? (
      <Text style={s.sub}>{description}</Text>
    ) : null}
  </View>
);

// HOME SCREEN
export function Home({ navigation }) {
  const { t, language } = useLanguage();

  return (
    <Screen
      title="TechLex"
      right={
        <Pressable
          style={s.kh}
          onPress={() => navigation.navigate('Profile')}
        >
          <Text style={{ color: C.text, fontWeight: '600' }}>
            {language.toUpperCase()} ▾
          </Text>
        </Pressable>
      }
    >
      <Pressable
        style={s.search}
        onPress={() => navigation.navigate('Explore')}
      >
        <Ionicons name="search" size={22} color={C.text} />
        <Text style={{ color: C.sub, fontSize: 15 }}>
          {t.search}
        </Text>
      </Pressable>

      <LinearGradient
        colors={['#0B2A8A', '#3B82F6']}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        style={s.hero}
      >
        <Text style={{
          color: '#fff',
          fontSize: 28,
          fontWeight: '700',
        }}>
          TechLex
        </Text>

        <Text style={{ color: '#fff', fontSize: 15 }}>
          {t.tagline}
        </Text>
      </LinearGradient>

      <H t={t.categories} />

      <View style={s.grid}>
        {cats.map((k, i) => (
          <Pressable
            key={k}
            style={s.cat}
            onPress={() =>
              navigation.navigate('Explore', { cat: k })
            }
          >
            <Ionicons
              name={catIcons[i]}
              size={24}
              color={C.primary}
            />

            <Text style={{
              fontSize: 10,
              color: C.text,
              textAlign: 'center',
              marginTop: 5,
            }}>
              {categoryName(k, language)}
            </Text>
          </Pressable>
        ))}
      </View>

      <H t={t.popularTerms} />

      {terms.slice(0, 3).map((term) => (
        <TermRow key={term.id} t={term} />
      ))}
    </Screen>
  );
}

// EXPLORE SCREEN
export function Explore({ route }) {
  const { t, language } = useLanguage();

  const [q, setQ] = useState('');
  const [cat, setCat] = useState(null);

  useEffect(() => {
    setCat(route.params?.cat || null);
  }, [route.params?.cat]);

  const res = terms.filter((term) => {
    const matchesCategory = !cat || term.cat === cat;

    const searchable = [
      term.name,
      term.full,
      term.def,
      term.simple,
      term.km,
      term.fr,
      term.kmDef,
      term.frDef,
    ]
      .filter(Boolean)
      .join(' ')
      .toLowerCase();

    const matchesSearch = searchable.includes(
      q.trim().toLowerCase()
    );

    return matchesCategory && matchesSearch;
  });

  return (
    <Screen title={t.explore}>
      <View style={s.search}>
        <Ionicons name="search" size={22} color={C.text} />

        <TextInput
          style={{
            flex: 1,
            fontSize: 15,
            color: C.text,
          }}
          placeholder={t.search}
          placeholderTextColor={C.sub}
          value={q}
          onChangeText={setQ}
        />
      </View>

      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        style={{ marginVertical: 12 }}
      >
        <Chip
          t={language === 'km' ? 'ទាំងអស់' :
            language === 'fr' ? 'Tout' : 'All'}
          on={!cat}
          onPress={() => setCat(null)}
        />

        {cats.map((k) => (
          <Chip
            key={k}
            t={categoryName(k, language)}
            on={cat === k}
            onPress={() => setCat(k)}
          />
        ))}
      </ScrollView>

      {res.length === 0 ? (
        <EmptyState
          icon="search-outline"
          title={t.noResults}
        />
      ) : (
        res.map((term) => (
          <TermRow key={term.id} t={term} />
        ))
      )}
    </Screen>
  );
}

// DETAIL SCREEN
export function Detail({ route, navigation }) {
  const { t, language } = useLanguage();
  const st = useStore();

  const term = terms.find(
    (item) => item.id === route.params?.id
  );

  const [contentLanguage, setContentLanguage] =
    useState(language);

  useEffect(() => {
    setContentLanguage(language);
  }, [language]);

  const favorite = term ? st.isFav(term.id) : false;

  useLayoutEffect(() => {
    if (!term) return;

    navigation.setOptions({
      title: term.name,
      headerRight: () => (
        <Pressable
          onPress={() => st.toggleFav(term.id)}
          hitSlop={12}
        >
          <Ionicons
            name={favorite ? 'bookmark' : 'bookmark-outline'}
            size={24}
            color={C.text}
          />
        </Pressable>
      ),
    });
  }, [navigation, term, favorite, st.toggleFav]);

  if (!term) {
    return (
      <View style={[s.empty, { flex: 1, backgroundColor: C.bg }]}>
        <Text style={s.emptyTitle}>{t.noResults}</Text>
        <Pressable onPress={() => navigation.goBack()}>
          <Text style={{ color: C.primary }}>
            {t.cancel}
          </Text>
        </Pressable>
      </View>
    );
  }

  const definitions = {
    en: term.def,
    km: term.kmDef || term.km,
    fr: term.frDef || term.fr,
  };

  const simpleExplanations = {
    en: term.simple,
    km: term.kmSimple,
    fr: term.frSimple,
  };

  const definition = definitions[contentLanguage];
  const simple = simpleExplanations[contentLanguage];

  const missingTranslation = language === 'km'
    ? 'មិនទាន់មានការបកប្រែនេះទេ។'
    : language === 'fr'
      ? 'Cette traduction n’est pas encore disponible.'
      : 'Translation is not available yet.';

  const Box = ({ label, body }) => (
    <View style={[s.card, { marginTop: 12 }]}>
      <Text style={{
        fontSize: 13,
        fontWeight: '700',
        color: C.primary,
      }}>
        {label}
      </Text>

      <Text style={{
        fontSize: 16,
        lineHeight: 27,
        color: C.text,
        marginTop: 8,
      }}>
        {body || missingTranslation}
      </Text>
    </View>
  );

  return (
    <View style={{ flex: 1, backgroundColor: C.bg }}>
      <ScrollView
        contentContainerStyle={{
          padding: 16,
          paddingBottom: 110,
        }}
      >
        <View style={[
          s.chip,
          { alignSelf: 'flex-start', marginRight: 0 },
        ]}>
          <Text style={{ color: C.text }}>
            {categoryName(term.cat, language)}
          </Text>
        </View>

        <Text style={{
          fontSize: 38,
          fontWeight: '700',
          color: C.text,
          marginTop: 12,
        }}>
          {term.name}
        </Text>

        <Text style={{
          fontSize: 16,
          color: C.sub,
        }}>
          {term.full}
        </Text>

        <Text style={{
          color: C.text,
          fontWeight: '700',
          marginTop: 22,
          marginBottom: 10,
        }}>
          {t.selectLanguage}
        </Text>

        <View style={s.seg}>
          {['km', 'en', 'fr'].map((code) => (
            <Pressable
              key={code}
              onPress={() => setContentLanguage(code)}
              style={[
                s.segI,
                contentLanguage === code && {
                  backgroundColor: C.container,
                },
              ]}
            >
              <Text style={{
                color: C.text,
                fontWeight: '600',
                fontSize: 13,
              }}>
                {languageNames[code]}
              </Text>
            </Pressable>
          ))}
        </View>

        <Box
          label={t.definition}
          body={definition}
        />

        <Box
          label={t.simpleExplanation}
          body={simple}
        />

        <Box
          label={t.example}
          body={term.example}
        />

        {term.related?.length > 0 && (
          <View style={{ marginTop: 20 }}>
            <Text style={s.hT}>{t.relatedTerms}</Text>

            {term.related.map((id) => {
              const relatedTerm = terms.find(
                (item) => item.id === id
              );

              if (!relatedTerm) return null;

              return (
                <Pressable
                  key={id}
                  style={s.row}
                  onPress={() => {
                    st.view(id);
                    navigation.push('Detail', { id });
                  }}
                >
                  <Text style={s.rowT}>
                    {relatedTerm.name}
                  </Text>

                  <Ionicons
                    name="chevron-forward"
                    size={20}
                    color={C.sub}
                  />
                </Pressable>
              );
            })}
          </View>
        )}
      </ScrollView>

      <Pressable
        style={s.fab}
        onPress={() => st.toggleFav(term.id)}
      >
        <Ionicons
          name={favorite ? 'bookmark' : 'bookmark-outline'}
          size={22}
          color="#fff"
        />

        <Text style={{
          color: '#fff',
          fontWeight: '600',
          fontSize: 15,
        }}>
          {favorite ? t.remove : t.save}
        </Text>
      </Pressable>
    </View>
  );
}

// FAVORITES SCREEN
export function Favorites() {
  const { t } = useLanguage();
  const st = useStore();

  const list = terms.filter((term) => st.isFav(term.id));

  return (
    <Screen title={t.favorites}>
      {list.length === 0 ? (
        <EmptyState
          icon="bookmark-outline"
          title={t.noFavorites}
          description={
            t.save
          }
        />
      ) : (
        <>
          <Text style={[s.sub, { marginBottom: 8 }]}>
            {list.length} {t.totalFavorites}
          </Text>

          {list.map((term) => (
            <TermRow key={term.id} t={term} />
          ))}
        </>
      )}
    </Screen>
  );
}

// PROFILE / SETTINGS SCREEN
export function Profile({ navigation }) {
  const st = useStore();

  const {
    t,
    language,
    changeLanguage,
    availableLanguages,
  } = useLanguage();

  const favs = terms.filter((term) => st.isFav(term.id));

  const recent = st.recent
    .map((id) => terms.find((term) => term.id === id))
    .filter(Boolean);

  const [changingLanguage, setChangingLanguage] = useState(false);

  const Stat = ({ label, big, small, progress }) => (
    <View style={[s.card, { flex: 1 }]}>
      <Text style={s.sub}>{label}</Text>

      <Text style={{
        fontSize: 30,
        fontWeight: '700',
        color: C.text,
      }}>
        {big}
      </Text>

      <Text style={s.sub}>{small}</Text>

      {progress != null && <Bar p={progress} />}
    </View>
  );

  const Quick = ({ icon, label, onPress }) => (
    <Pressable style={s.quick} onPress={onPress}>
      <Ionicons name={icon} size={23} color={C.primary} />

      <Text style={{
        fontSize: 11,
        color: C.text,
        marginTop: 6,
        textAlign: 'center',
      }}>
        {label}
      </Text>
    </Pressable>
  );

  const selectLanguage = async (code) => {
    const success = await changeLanguage(code);

    if (success) {
      setChangingLanguage(false);
    } else {
      Alert.alert(
        'TechLex',
        'Unable to save language. Please try again.'
      );
    }
  };

  return (
    <Screen title={t.profile}>
      <View style={[
        s.card,
        {
          flexDirection: 'row',
          alignItems: 'center',
          gap: 16,
        },
      ]}>
        <View style={[
          s.avatar,
          {
            width: 56,
            height: 56,
            borderRadius: 28,
            backgroundColor: C.primary,
          },
        ]}>
          <Text style={{
            color: '#fff',
            fontSize: 22,
            fontWeight: '700',
          }}>
            T
          </Text>
        </View>

        <View style={{ flex: 1 }}>
          <Text style={{
            fontSize: 18,
            color: C.text,
            fontWeight: '600',
          }}>
            {t.guest}
          </Text>

          <Text style={s.sub}>
            {language === 'km'
              ? 'ទិន្នន័យរក្សាទុកក្នុងឧបករណ៍នេះ'
              : language === 'fr'
                ? 'Données enregistrées sur cet appareil'
                : 'Data saved on this device'}
          </Text>
        </View>
      </View>

      <H t={t.settings} />

      <Pressable
        style={s.settingRow}
        onPress={() => setChangingLanguage(!changingLanguage)}
      >
        <Ionicons
          name="language-outline"
          size={23}
          color={C.primary}
        />

        <View style={{ flex: 1 }}>
          <Text style={s.rowT}>{t.language}</Text>
          <Text style={s.sub}>
            {languageNames[language]}
          </Text>
        </View>

        <Ionicons
          name={changingLanguage ? 'chevron-up' : 'chevron-down'}
          size={20}
          color={C.sub}
        />
      </Pressable>

      {changingLanguage && (
        <View style={[s.card, { marginTop: 8 }]}>
          <Text style={s.rowT}>{t.selectLanguage}</Text>

          {availableLanguages.map((item) => (
            <Pressable
              key={item.code}
              style={s.languageRow}
              onPress={() => selectLanguage(item.code)}
            >
              <Text style={{ fontSize: 20 }}>
                {item.flag}
              </Text>

              <Text style={{
                flex: 1,
                color: C.text,
                fontSize: 15,
              }}>
                {item.name}
              </Text>

              {language === item.code && (
                <Ionicons
                  name="checkmark-circle"
                  size={22}
                  color={C.primary}
                />
              )}
            </Pressable>
          ))}
        </View>
      )}

      <H t={language === 'km' ? 'វឌ្ឍនភាពនៃការសិក្សា' :
        language === 'fr' ? 'Votre progression' : 'Your Progress'} />

      <View style={{ flexDirection: 'row', gap: 8 }}>
        <Stat
          label={t.termsLearned}
          big={st.viewed.length}
          small={`of ${terms.length} terms`}
          progress={
            terms.length
              ? Math.min(st.viewed.length / terms.length, 1)
              : 0
          }
        />

        <Stat
          label={t.learningStreak}
          big={st.streak}
          small={language === 'km' ? 'ថ្ងៃ' : 'days'}
        />
      </View>

      <H
        t={t.favorites}
        right={
          <Link
            t={t.seeAll}
            onPress={() => navigation.navigate('Favorites')}
          />
        }
      />

      {favs.length === 0 ? (
        <Text style={s.sub}>{t.noFavorites}</Text>
      ) : (
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
        >
          {favs.map((term) => (
            <Pressable
              key={term.id}
              style={[
                s.card,
                {
                  width: 130,
                  height: 96,
                  marginRight: 8,
                  justifyContent: 'space-between',
                },
              ]}
              onPress={() => {
                st.view(term.id);
                navigation.navigate('Detail', { id: term.id });
              }}
            >
              <Ionicons
                name="bookmark"
                size={20}
                color={C.primary}
              />

              <Text style={{
                fontWeight: '600',
                color: C.text,
              }}>
                {term.name}
              </Text>
            </Pressable>
          ))}
        </ScrollView>
      )}

      <H t={t.recentTerms} />

      {recent.length === 0 ? (
        <Text style={s.sub}>{t.noHistory}</Text>
      ) : (
        recent.map((term) => (
          <TermRow key={term.id} t={term} />
        ))
      )}

      <H t={t.appName} />

      <Text style={s.sub}>
        TechLex v1.0.0
      </Text>

      <Text style={[s.sub, { marginTop: 4 }]}>
        {language === 'km'
          ? 'វចនានុក្រមពាក្យបច្ចេកវិទ្យា'
          : language === 'fr'
            ? 'Dictionnaire des termes techniques'
            : 'Technical Terms Dictionary'}
      </Text>
    </Screen>
  );
}

// STYLES
const s = StyleSheet.create({
  bar: {
    height: 56,
    paddingHorizontal: 16,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },

  barT: {
    fontSize: 23,
    fontWeight: '700',
    color: C.text,
  },

  kh: {
    height: 40,
    paddingHorizontal: 12,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: C.outline,
    justifyContent: 'center',
  },

  search: {
    minHeight: 56,
    borderRadius: 28,
    backgroundColor: C.surf,
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    gap: 12,
  },

  hero: {
    height: 112,
    borderRadius: 28,
    padding: 20,
    marginTop: 12,
    justifyContent: 'center',
  },

  h: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    minHeight: 48,
    marginTop: 8,
  },

  hT: {
    fontSize: 18,
    fontWeight: '700',
    color: C.text,
  },

  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },

  cat: {
    width: '23.5%',
    minHeight: 76,
    borderRadius: 16,
    backgroundColor: C.surf,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 4,
  },

  row: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 16,
    minHeight: 56,
    paddingVertical: 8,
  },

  rowT: {
    fontSize: 16,
    fontWeight: '600',
    color: C.text,
  },

  sub: {
    fontSize: 13,
    color: C.sub,
    lineHeight: 21,
  },

  avatar: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: C.container,
    alignItems: 'center',
    justifyContent: 'center',
  },

  chip: {
    minHeight: 36,
    paddingHorizontal: 12,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: C.outline,
    justifyContent: 'center',
    marginRight: 8,
  },

  card: {
    backgroundColor: C.surf,
    borderRadius: 16,
    padding: 16,
  },

  seg: {
    flexDirection: 'row',
    marginTop: 8,
    borderWidth: 1,
    borderColor: C.outline,
    borderRadius: 20,
    overflow: 'hidden',
  },

  segI: {
    flex: 1,
    minHeight: 42,
    alignItems: 'center',
    justifyContent: 'center',
  },

  fab: {
    position: 'absolute',
    right: 16,
    bottom: 24,
    minHeight: 56,
    paddingHorizontal: 20,
    borderRadius: 16,
    backgroundColor: C.primary,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    elevation: 6,
  },

  track: {
    height: 8,
    borderRadius: 4,
    backgroundColor: C.container,
    marginTop: 6,
    overflow: 'hidden',
  },

  fill: {
    height: 8,
    borderRadius: 4,
    backgroundColor: C.primary,
  },

  quick: {
    flex: 1,
    height: 80,
    borderRadius: 16,
    backgroundColor: C.surf,
    alignItems: 'center',
    justifyContent: 'center',
  },

  empty: {
    alignItems: 'center',
    justifyContent: 'center',
    padding: 28,
    gap: 10,
  },

  emptyTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: C.text,
    textAlign: 'center',
  },

  settingRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    minHeight: 64,
    padding: 12,
    backgroundColor: C.surf,
    borderRadius: 14,
  },

  languageRow: {
    minHeight: 52,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: C.outline,
  },
});
