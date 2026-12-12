import React, { useMemo, useRef, useState } from 'react';
import { Alert, Pressable, SafeAreaView, StyleSheet, Text, TextInput, View } from 'react-native';
import { WebView } from 'react-native-webview';
import * as DocumentPicker from 'expo-document-picker';
import * as FileSystem from 'expo-file-system/legacy';
import { useRouter } from 'expo-router';

const EDITOR_URL = 'https://maxysulke-art.github.io/clip-cutter/';
const MAX_IMPORT_BYTES = 180 * 1024 * 1024;

export default function TjrStudioScreen() {
  const router = useRouter();
  const web = useRef<WebView>(null);
  const [url, setUrl] = useState('');
  const [busy, setBusy] = useState(false);
  const [webReady, setWebReady] = useState(false);
  const styles = useMemo(() => StyleSheet.create({
    page: { flex: 1, backgroundColor: '#090713' },
    bar: { paddingHorizontal: 14, paddingTop: 10, paddingBottom: 12, backgroundColor: '#171126', gap: 9 },
    heading: { color: '#fff', fontSize: 18, fontWeight: '800' },
    input: { minHeight: 46, borderRadius: 10, paddingHorizontal: 12, color: '#fff', backgroundColor: '#29213b', borderWidth: 1, borderColor: '#574477' },
    action: { minHeight: 44, borderRadius: 10, alignItems: 'center', justifyContent: 'center', backgroundColor: '#8b5cf6' },
    secondary: { backgroundColor: '#29213b', borderWidth: 1, borderColor: '#574477' },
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
    // Maglev intentionally requires the user to confirm the link on its download screen.
    router.push({ pathname: '/add-download', params: { url: value } });
  };

  const importVideo = async () => {
    if (!webReady || busy) return;
    try {
      const picked = await DocumentPicker.getDocumentAsync({ type: 'video/*', copyToCacheDirectory: true, multiple: false });
      if (picked.canceled || !picked.assets?.[0]) return;
      const asset = picked.assets[0];
      if (asset.size && asset.size > MAX_IMPORT_BYTES) {
        Alert.alert('Video is too large', 'For this first in-app import, choose a video smaller than 180 MB.');
        return;
      }
      setBusy(true);
      const base64 = await FileSystem.readAsStringAsync(asset.uri, { encoding: FileSystem.EncodingType.Base64 });
      const payload = JSON.stringify({ name: asset.name || 'downloaded-video.mp4', type: asset.mimeType || 'video/mp4', base64 });
      const script = `(() => { const p = ${payload}; const raw = atob(p.base64); const bytes = new Uint8Array(raw.length); for (let i=0;i<raw.length;i++) bytes[i] = raw.charCodeAt(i); const file = new File([bytes], p.name, { type: p.type }); const input = document.getElementById('file'); if (!input) { alert('The editor file input was not found.'); return; } const transfer = new DataTransfer(); transfer.items.add(file); input.files = transfer.files; input.dispatchEvent(new Event('change', { bubbles: true })); })(); true;`;
      web.current?.injectJavaScript(script);
    } catch (error) {
      Alert.alert('Could not import video', error instanceof Error ? error.message : 'The selected file could not be read.');
    } finally {
      setBusy(false);
    }
  };

  return (
    <SafeAreaView style={styles.page}>
      <View style={styles.bar}>
        <Text style={styles.heading}>TJR Clip Studio</Text>
        <TextInput value={url} onChangeText={setUrl} placeholder="Paste a video link to download" placeholderTextColor="#a99bbd" autoCapitalize="none" autoCorrect={false} keyboardType="url" style={styles.input} />
        <Pressable onPress={startDownload} style={styles.action}><Text style={styles.actionText}>Download with Maglev</Text></Pressable>
        <Pressable onPress={importVideo} disabled={!webReady || busy} style={[styles.action, styles.secondary]}><Text style={styles.actionText}>{busy ? 'Importing video…' : 'Open downloaded video in editor'}</Text></Pressable>
        <Text style={styles.hint}>Download with Maglev, then open the saved video here to edit it. In-app import currently supports files up to 180 MB.</Text>
      </View>
      <WebView ref={web} source={{ uri: EDITOR_URL }} style={styles.web} javaScriptEnabled domStorageEnabled allowsInlineMediaPlayback originWhitelist={['https://*']} onLoadEnd={() => setWebReady(true)} />
    </SafeAreaView>
  );
}
