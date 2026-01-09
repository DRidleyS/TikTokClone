import { CameraView, CameraType, useCameraPermissions, useMicrophonePermissions } from 'expo-camera';
import { useState, useEffect, useRef } from 'react';
import { Button, StyleSheet, Text, TouchableOpacity, View, TextInput, Platform, KeyboardAvoidingView } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import * as Linking from 'expo-linking';
import { router } from 'expo-router';
import { VideoView, useVideoPlayer } from 'expo-video';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function NewPostScreen() {
    const [facing, setFacing] = useState<CameraType>('back');
    const [isRecording, setIsRecording] = useState<boolean>(false);
    const cameraRef = useRef<CameraView>(null);
    const [permission, requestPermission] = useCameraPermissions();
    const [micPermission, requestMicPermission] = useMicrophonePermissions();
    const [video, setVideo] = useState<string>();
    const [description, setDescription] = useState<string>('');

    const videoPlayer = useVideoPlayer(null, (player) => {
        player.loop = true;
        })
    useEffect(() => {

        (async () => {
            if (permission && !permission.granted && permission.canAskAgain) {
                        await requestPermission();
                        }

            if (micPermission && !micPermission.granted && micPermission.canAskAgain) {
                        await requestMicPermission();
                        }
            })();
        }, [permission, micPermission])
        if (!permission || !micPermission) {
            return <View />;
            }
    if ((permission && !permission.granted && !permission.canAskAgain) || (micPermission && !micPermission.granted && !micPermission.canAskAgain)) {
               return (
                   <View style={styles.permissionContainer}>
                   <Text style={styles.permissionText}>
                   We need some permissions to use this feature
                   </Text>
                   <Button title='Grant Permission' onPress={() => Linking.openSettings()}/>
                   </View>
                   )
                }
    const toggleCameraFacing = () => setFacing(current => (current === 'back' ? 'front' : 'back'));
    const selectFromGallery = () => {
        console.log('yup')
        };

    const startRecording = async () => {
        setIsRecording(true);
        const recordedVideo = await cameraRef.current?.recordAsync();
        if (recordedVideo?.uri) {
            const uri = recordedVideo.uri
            setVideo(uri)
            await videoPlayer.replaceAsync({ uri })
            videoPlayer.play()
            }
        }
    const stopRecording = () => {
        setIsRecording(false);
        cameraRef.current?.stopRecording();
        }
    const dismissVideo = () => {
        setVideo(undefined);
        videoPlayer.release();
        };

    const postVideo = () => {

        };
    const renderCamera = () => {
        return (
            <View style={{flex: 1}}>
                    <CameraView mode='video' ref={cameraRef} style={{flex: 1}} facing={facing}/>
                    <View style={styles.topBar}>
                        <Ionicons name='close' size={40} color='white' onPress={() => router.back()} />
                    </View>
                    <View style={styles.bottomControl}>
                        <Ionicons name='images' size={40} color='white' onPress={(selectFromGallery)} />
                        <TouchableOpacity style={[styles.recordButton, isRecording && styles.recordingButton]} onPress={isRecording ? stopRecording : startRecording}/>
                        <Ionicons name='camera-reverse' size={40} color='white' onPress={toggleCameraFacing} />
                    </View>
                    </View>
            );
        }

    const renderRecordedVideo = () => {
        return (
        <SafeAreaView style={{flex: 1}} edges={['bottom']}>
        <Ionicons name='close' size={32} color='white' style={styles.closeIcon} onPress={() => dismissVideo()} />
        <View style={styles.videoWrapper}>
        <VideoView
        player={videoPlayer}
        contentFit="cover"
        style={styles.userRecordedVideo}
        />
        </View>

        <KeyboardAvoidingView behavior={Platform.OS === 'android' ? 'padding' : undefined}style={styles.descriptionContainer}>


        <TextInput
        style={styles.input}
        placeholder='Describe your content...'
        placeholderTextColor='#aaa'
        multiline
        value={description}
        onChangeText={setDescription}
        />
        <TouchableOpacity style={styles.postButton} onPress={postVideo}>
        <Text style={styles.postText}>Post</Text>
        </TouchableOpacity>
        </KeyboardAvoidingView>

        </SafeAreaView>

            )


        };
    return(
    <>
    {video ? renderRecordedVideo() : renderCamera()}
    </>
    );

    }


const styles = StyleSheet.create({
    permissionContainer: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 20
        },
    permissionText: {
    color: 'white',
    textAlign: 'center',
    fontSize: 20,
        },
    recordButton: {
        width: 80,
        height: 80,
        backgroundColor: '#fff',
        borderRadius: 40
        },
    topBar: {
        position: 'absolute',
        top: 45,
        left: 10
        },
    recordingButton: {
        backgroundColor: "red"
        },
    bottomControl: {
        position: 'absolute',
        bottom: 30,
        flexDirection: "row",
        alignItems: 'center',
        width: '100%',
        justifyContent: 'space-around'
        },
    closeIcon: {
        top: 45,
        left: 10,
        position: "absolute",
        zIndex: 1
        },
    userRecordedVideo: {
        aspectRatio: 9/16
        },
    input: {
        color: 'black',
        flex: 1,
        backgroundColor: "white",
        borderRadius: 10,
        paddingVertical: 15,
        paddingHorizontal: 10,
        maxHeight: 110
        },
    postText: {
        color: 'white',
        fontSize: 17,
        fontWeight: '700'
        },
    postButton: {
        color: 'white',
        backgroundColor: 'red',
        alignItems: 'center',
        justifyContent: 'center',
        padding: 10,
        borderRadius: 10,
        },
    videoWrapper: {
        flex: 1
        },
    descriptionContainer: {
        paddingHorizontal: 5,
        flexDirection: 'row',
        gap: 10,
        marginBottom: 15
        }
    });