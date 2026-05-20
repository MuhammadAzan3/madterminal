import {
  View,
  Text,
  FlatList,
  TouchableOpacity,
  StyleSheet,
  Alert
} from 'react-native';

const dummyChats = [

  {
    id:'1',
    name:'Ahmed Khan',
    last:'Is the drill available?',
    time:'2m ago',
    initial:'A',
    unread:2
  },

  {
    id:'2',
    name:'Sara Malik',
    last:'Thanks for the response!',
    time:'1h ago',
    initial:'S',
    unread:0
  },

];

export default function Messages() {

  return (

    <View style={styles.container}>

      <Text style={styles.header}>
        Messages
      </Text>

      <FlatList
        data={dummyChats}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (

          <TouchableOpacity
            style={styles.row}
            onPress={() =>
              Alert.alert(
                'Coming Soon',
                'Chat coming soon!'
              )
            }
          >

            <View style={styles.avatar}>
              <Text style={styles.initial}>
                {item.initial}
              </Text>
            </View>

            <View style={{ flex: 1 }}>

              <Text style={styles.name}>
                {item.name}
              </Text>

              <Text style={styles.last}>
                {item.last}
              </Text>

            </View>

            <Text style={styles.time}>
              {item.time}
            </Text>

          </TouchableOpacity>

        )}
      />

    </View>

  );

}

const styles = StyleSheet.create({

  container: {
    flex: 1,
    backgroundColor: '#F8FAFC',
    padding: 20,
  },

  header: {
    fontSize: 24,
    fontWeight: 'bold',
    marginTop: 50,
    marginBottom: 20,
  },

  row: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 15,
    borderBottomWidth: 1,
    borderColor: '#E2E8F0',
  },

  avatar: {
    width: 50,
    height: 50,
    borderRadius: 25,
    backgroundColor: '#2563EB',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 15,
  },

  initial: {
    color: 'white',
    fontWeight: 'bold',
    fontSize: 18,
  },

  name: {
    fontWeight: 'bold',
    color: '#1E293B',
  },

  last: {
    color: '#64748B',
    marginTop: 4,
  },

  time: {
    color: '#94A3B8',
    fontSize: 12,
  },

});