import { useEvent } from "expo";
import { useVideoPlayer, VideoView } from "expo-video";
import {
  StyleSheet,
  View,
  Button,
  Text,
  Dimensions,
  TouchableOpacity,
} from "react-native";
import { Ionicons } from "@expo/vector-icons/";
import { useCallback } from 'react';
import { useFocusEffect } from '@react-navigation/native';


type VideoItemProps = {
    postItem: Post
    isActive: boolean;
    }

export default function PostListItem({postItem, isActive}: VideoItemProps) {
  const { height } = Dimensions.get("window");
  const { nrOfComments, nrOfLikes, nrOfShares, description, username, user, video_url } = postItem;
  const player = useVideoPlayer(video_url, (player) => {
    player.loop = true;
    player.play();
  });

  useFocusEffect(
      useCallback(() => {
          if(!player) return;

          try {
              if(isActive) {
                  player.play()
                  }
              }
          catch(error) {
              console.log(error);
              }
          return () => {
              try {
                  if (player && isActive) {
                      player.pause()
                      }
                  }
              catch (error) {
                  console.log(error)
                  }
              }

          },[isActive, player])
      )

  return (
    <View style={{ height: height - 75 }}>
      <VideoView
        style={{ flex: 1 }}
        player={player}
        contentFit="cover"
        nativeControls={false}
      />
      <View style={styles.interactionBar}>
        <TouchableOpacity
          style={styles.interactionButton}
          onPress={() => console.log("Like pressed")}
        >
          <Ionicons name="heart" size={33} color="white" />
          <Text style={styles.interactionText}>{nrOfLikes[0]?.count || 0}</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.interactionButton}
          onPress={() => console.log("Comment pressed")}
        >
          <Ionicons name="chatbubble" size={33} color="white" />
          <Text style={styles.interactionText}>{nrOfComments[0]?.count || 0}</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.interactionButton}
          onPress={() => console.log("Share pressed")}
        >
          <Ionicons name="arrow-redo" size={33} color="white" />
          <Text style={styles.interactionText}>{nrOfShares[0]?.count || 0}</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.avatar} onPress={() => console.log("Profile pressed")}>
          <Text style={styles.avatarText}>{user.username.charAt(0).toUpperCase()}</Text>
        </TouchableOpacity>


      </View>

      <View style={styles.videoInfo}>
              <Text style={styles.username}>{user.username}</Text>
              <Text style={styles.description}>{description}</Text>
              </View>

    </View>
  );
}

const styles = StyleSheet.create({
  interactionBar: {
    position: "absolute",
    right: 20,
    bottom: 20,
    alignItems: "center",
    gap: 25,
  },
  interactionButton: {
    alignItems: "center",
    gap: 5,
  },
  interactionText: {
    color: "#fff",
    fontSize: 12,
    fontWeight: "600",
  },
    avatar: {
        width: 35,
        height:35,
        backgroundColor: '#fff',
        borderRadius: 20,
        justifyContent: 'center',
        alignItems: 'center',
        },
    avatarText: {
        fontWeight: 'bold',
        fontSize: 25,
        },
    videoInfo: {
        position: 'absolute',
        bottom: 20,
        left: 20,
        right: 100,
        },
    username: {
        color: 'white',
        fontSize: 16,
        fontWeight: '600',
        },
    description: {
        color: 'white',

        },
});
