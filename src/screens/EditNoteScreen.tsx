import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  Alert,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { addNote } from '../storage/NoteStorage';

type Props = {
  navigation: NativeStackNavigationProp<any>;
};

const EditNoteScreen = ({ navigation }: Props) => {
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [saving, setSaving] = useState(false);

  const handleSave = async () => {
    // Validation
    if (!title.trim() && !content.trim()) {
      Alert.alert('Empty Note', 'Please add a title or some content!');
      return;
    }

    setSaving(true);
    await addNote({ title: title.trim(), content: content.trim() });
    setSaving(false);

    // Go back to Home after saving
    navigation.goBack();
  };

  return (
    <SafeAreaView style={styles.container}>
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
        style={{ flex: 1 }}
      >
        <ScrollView contentContainerStyle={styles.scrollContent}>

          <TextInput
            style={styles.titleInput}
            placeholder="Note title..."
            placeholderTextColor="#BDBDBD"
            value={title}
            onChangeText={setTitle}
            maxLength={100}
          />

          <TextInput
            style={styles.contentInput}
            placeholder="Write your note here..."
            placeholderTextColor="#BDBDBD"
            value={content}
            onChangeText={setContent}
            multiline
            textAlignVertical="top"
          />

          <TouchableOpacity
            style={[styles.saveBtn, saving && styles.saveBtnDisabled]}
            onPress={handleSave}
            disabled={saving}
          >
            <Text style={styles.saveBtnText}>
              {saving ? 'Saving...' : '💾 Save Note'}
            </Text>
          </TouchableOpacity>

        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FAFAFA',
  },
  scrollContent: {
    padding: 20,
    flexGrow: 1,
  },
  titleInput: {
    fontSize: 22,
    fontWeight: '700',
    color: '#212121',
    borderBottomWidth: 2,
    borderBottomColor: '#6C63FF',
    paddingVertical: 10,
    marginBottom: 16,
  },
  contentInput: {
    fontSize: 16,
    color: '#424242',
    lineHeight: 24,
    minHeight: 300,
    paddingVertical: 8,
  },
  saveBtn: {
    backgroundColor: '#6C63FF',
    padding: 16,
    borderRadius: 14,
    alignItems: 'center',
    marginTop: 24,
  },
  saveBtnDisabled: {
    backgroundColor: '#B0A8FF',
  },
  saveBtnText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '700',
  },
});

export default EditNoteScreen;