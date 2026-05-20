import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet
} from 'react-native';

export default function Explore() {

  return (

    <View style={styles.container}>

      <View style={styles.circle}>
        <Text style={styles.icon}>🔍</Text>
      </View>

      <Text style={styles.title}>
        Explore
      </Text>

      <Text style={styles.sub}>
        Discover tools near you
      </Text>

      <TouchableOpacity style={styles.button}>

        <Text style={styles.btnText}>
          Notify Me
        </Text>

      </TouchableOpacity>

      <Text style={styles.bottom}>
        This feature is under development
      </Text>

    </View>

  );

}

const styles = StyleSheet.create({

  container: {
    flex: 1,
    backgroundColor: '#F8FAFC',
    justifyContent: 'center',
    alignItems: 'center',
  },

  circle: {
    width: 200,
    height: 200,
    borderRadius: 100,
    backgroundColor: '#DBEAFE',
    justifyContent: 'center',
    alignItems: 'center',
  },

  icon: {
    fontSize: 60,
  },

  title: {
    fontSize: 26,
    fontWeight: 'bold',
    color: '#1E293B',
    marginTop: 30,
  },

  sub: {
    color: '#64748B',
    marginTop: 10,
  },

  button: {
    borderWidth: 1,
    borderColor: '#2563EB',
    paddingHorizontal: 30,
    paddingVertical: 12,
    borderRadius: 30,
    marginTop: 30,
  },

  btnText: {
    color: '#2563EB',
    fontWeight: 'bold',
  },

  bottom: {
    color: '#94A3B8',
    marginTop: 20,
    fontStyle: 'italic',
  },

});