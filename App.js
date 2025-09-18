import React, { useState, useEffect } from 'react';
import { SafeAreaView, View, TextInput, StyleSheet, Text, TouchableOpacity, ScrollView, useWindowDimensions } from 'react-native';

export default function App() {
    const [prompt, setPrompt] = useState('');
    const [prompt2, setPrompt2] = useState('');
    const [resposta, setResposta] = useState('');
    const { width: windowWidth } = useWindowDimensions();
    
    const getResponsiveWidth = () => {
        if (windowWidth < 768) { // Celular
            return '95%';
        } else if (windowWidth < 1024) { // Tablet
            return '80%';
        } else { // Desktop
            return '60%';
        }
    };

    const apiKey = 'AIzaSyDorgRPcuO-GMFGs9bhOz9U5Sy9kylFBIA';

    const url = `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent?key=${apiKey}`;

    const perguntar = async () => {
        try {
            const resposta = await fetch(url, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    "contents": [{
                        "parts": [{
                            "text": `${prompt} ou ${prompt2}, quem vence em uma luta mortal? Explique de forma engraçada e descontraída.`
                        }]
                    }]
                })
            });
            const data = await resposta.json();
            setResposta(data.candidates?.[0]?.content?.parts?.[0]?.text || 'Sem resposta');
        } catch (error) {
            console.error(error);
            setResposta('ficou paia');
        }
    };

    return (
        <SafeAreaView style={styles.container}>
            <ScrollView contentContainerStyle={styles.scrollContainer}>
                <View style={[styles.content, { width: getResponsiveWidth() }]}>
                    <Text style={[styles.paragraph, { fontSize: windowWidth < 768 ? 24 : 32 }]}>
                        Quem vence?
                    </Text>
                    <TextInput
                        style={[styles.input, { width: '100%' }]}
                        onChangeText={text => setPrompt(text)}
                        value={prompt}
                        placeholder="Digite seu objeto que vai lutar..."
                        placeholderTextColor="#666"
                        multiline={windowWidth < 768}
                    />
                    <TextInput
                        style={[styles.input, { width: '100%' }]}
                        onChangeText={text => setPrompt2(text)}
                        value={prompt2}
                        placeholder="Digite seu segundo objeto..."
                        placeholderTextColor="#666"
                        multiline={windowWidth < 768}
                    />
                    <TouchableOpacity 
                        style={[styles.button, { width: '100%' }]} 
                        onPress={perguntar}
                    >
                        <Text style={styles.buttonText}>Perguntar</Text>
                    </TouchableOpacity>
                    {resposta ? (
                        <View style={[styles.respostaContainer, { width: '100%' }]}>
                            <Text style={[styles.respostaText, { fontSize: windowWidth < 768 ? 16 : 18 }]}>
                                {resposta}
                            </Text>
                        </View>
                    ) : null}
                </View>
            </ScrollView>
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#fff',
    },
    scrollContainer: {
        flexGrow: 1,
        alignItems: 'center',
        paddingHorizontal: 16,
        paddingTop: 40,
        paddingBottom: 20,
    },
    content: {
        width: '100%',
        alignItems: 'center',
        maxWidth: 600,
    },
    paragraph: {
        textAlign: 'center',
        fontWeight: 'bold',
        marginBottom: 24,
        color: '#333',
        fontSize: 28,
        letterSpacing: 0.5,
    },
    input: {
        width: '100%',
        minHeight: 56,
        borderColor: '#e0e0e0',
        borderWidth: 1.5,
        borderRadius: 12,
        paddingHorizontal: 16,
        paddingVertical: 12,
        marginBottom: 16,
        fontSize: 16,
        backgroundColor: '#ffffff',
        textAlignVertical: 'top',
        shadowColor: '#000',
        shadowOffset: {
            width: 0,
            height: 1,
        },
        shadowOpacity: 0.1,
        shadowRadius: 2,
        elevation: 2,
    },
    button: {
        backgroundColor: '#2196F3',
        borderRadius: 12,
        height: 56,
        justifyContent: 'center',
        alignItems: 'center',
        width: '100%',
        shadowColor: '#000',
        shadowOffset: {
            width: 0,
            height: 2,
        },
        shadowOpacity: 0.2,
        shadowRadius: 4,
        elevation: 4,
    },
    buttonText: {
        color: '#fff',
        fontSize: 18,
        fontWeight: '600',
        letterSpacing: 0.5,
    },
    respostaContainer: {
        marginTop: 24,
        padding: 20,
        backgroundColor: '#f8f9fa',
        borderRadius: 16,
        width: '100%',
        borderWidth: 1,
        borderColor: '#e9ecef',
        shadowColor: '#000',
        shadowOffset: {
            width: 0,
            height: 1,
        },
        shadowOpacity: 0.1,
        shadowRadius: 2,
        elevation: 2,
    },
    respostaText: {
        fontSize: 16,
        color: '#333',
        lineHeight: 24,
    }
});