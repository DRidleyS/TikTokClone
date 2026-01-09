import { Tabs } from 'expo-router';
import { Entypo, FontAwesome5, MaterialCommunityIcons, Feather } from '@expo/vector-icons';

export default function TabsLayout() {
  return (
    <Tabs>
      <Tabs.Screen
        name="index"
        options={{
          title: 'Home',
          headerShown: false,
          tabBarIcon: ({ color }) => (
            <Entypo name="home" size={24} color={color} />
          ),
        }}
      />
      <Tabs.Screen
                    name="friends"
                    options={{
                      title: 'Friends',
                      tabBarIcon: ({ color }) => (
                        <FontAwesome5 name="user-friends" size={24} color={color} />
                      ),
                    }}
                  />
      <Tabs.Screen
                    name="newPost"
                    options={{
                      title: 'New Post',
                      headerShown: false,

                      tabBarIcon: ({ color }) => (
                        <Entypo name="plus" size={24} color={color} />
                      ),
                    }}
                  />
      <Tabs.Screen
                          name="inbox"
                          options={{
                            title: 'Inbox',
                            tabBarIcon: ({ color }) => (
                              <Feather name="inbox" size={24} color={color} />
                            ),
                          }}
                        />
      <Tabs.Screen
                    name="profile"
                    options={{
                      title: 'Profile',
                      tabBarIcon: ({ color }) => (
                        <Feather name="user" size={24} color={color} />
                      ),
                    }}
                  />
    </Tabs>
  );
}