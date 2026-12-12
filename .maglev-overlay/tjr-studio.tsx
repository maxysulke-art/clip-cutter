import React, { useMemo, useState } from 'react';
import { Alert, Pressable, SafeAreaView, StyleSheet, Text, TextInput, View } from 'react-native';
import { WebView } from 'react-native-webview';
import { useRouter } from 'expo-router';

const EDITOR_URL = 'https://maxysulke-art.github.io/clip-cutter/';

export default function TjrStudioScreen() {
  const router = useRouter();
  const [url, setUrl] = useState('');
  const [showEditor, setShowEditor] = useState(true);
  const styles = useMemo(() => StyleSheet.create({
    page: { flex: 1, backgroundColor: '#090713' },
    bar: { paddingHorizontal: 14, paddingTop: 10, paddingBottom: 12, backgroundColor: '#171126', gap: 9 },
    heading: { color: '#fff', fontSize: 18, fontWeight: '800' },
    input: { minHeight: 46, borderRadius: 10, paddingHorizontal: 12, color: '#fff', backgroundColor: '#29213b', borderWidth: 1, borderColor: '#574477' },
    action: { minHeight: 44, borderRadius: 10, alignItems: 'center', justifyContent: 'center', backgroundColor: '#8b5cf6' },
    actionText: { color: '#fff', fontWeight: '800' },
    hint: { color: '#c9bddc', fontSize: 12 },
    web: { flex: 1, backgroundColor: '#090713' },
  }), []);
  const startDownload = () => {
    const value = url.trim();
    if (!/^https?:\/\//i.test(value)) {
      Alert.alert('Enter a video link', 'Paste a supported video URL beginning with https:// or http://.');
      return;
    }
    router.push({ pathname: '/add-download', params: { url: value, from: 'tjr-studio' } });
  };
  return (
    <SafeAreaView style={styles.page}>
      <View style={styles.bar}>
        <Text style={styles.heading}>TJR Clip Studio</Text>
        <TextInput value={url} onChangeText={setUrl} placeholder="Paste a video link to download" placeholderTextColor="#a99bbd" autoCapitalize="none" autoCorrect={false} keyboardType="url" style={styles.input} />
        <Pressable onPress={startDownload} style={styles.action}><Text style={styles.actionText}>Download with Maglev</Text></Pressable>
        <Text style={styles.hint}>Downloads use Maglev's native engine. After downloading, open the saved video in the editor.</Text>
      </View>
      <WebView source={{ uri: EDITOR_URL }} style={styles.web} javaScriptEnabled domStorageEnabled allowsInlineMediaPlayback originWhitelist={['https://*']} />
    </SafeAreaView>
  );
}
