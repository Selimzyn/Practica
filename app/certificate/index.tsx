// app/certificate/index.tsx
import { useRouter } from 'expo-router';
import React from 'react';
import {
  ScrollView,
  Share,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { halls } from '../../constants/data';
import { useProgressStore } from '../../store/progressStore';



export default function CertificateScreen() {
  const router = useRouter();
  const { completedHalls, certificates, addCertificate } = useProgressStore();
  
const totalHalls = halls?.length || 0;
  const allCompleted = completedHalls.length === totalHalls;
  
  React.useEffect(() => {
    if (allCompleted && certificates.length === 0) {
      addCertificate('full_museum');
    }
  }, [allCompleted]);
  
  const shareCertificate = async () => {
    const message = `🎓 Я успешно прошел музейный квест и посетил все ${totalHalls} залов музея!\n\nПройденные залы:\n${completedHalls.map(hallId => {
      const hall = halls.find(h => h.id === hallId);
      return `✓ ${hall?.title}`;
    }).join('\n')}\n\n#МузейныйКвест #Сертификат`;
    
    try {
      await Share.share({
        message: message,
        title: 'Мой сертификат о прохождении квеста',
      });
    } catch (error) {
      console.log(error);
    }
  };
  
  if (!allCompleted) {
    return (
      <View style={styles.container}>
        <View style={styles.errorContainer}>
          <Text style={styles.errorIcon}>🔒</Text>
          <Text style={styles.errorTitle}>Сертификат недоступен</Text>
          <Text style={styles.errorText}>
            Вам нужно пройти все {totalHalls} залов музея, чтобы получить сертификат.
          </Text>
          <Text style={styles.progressText}>
            Пройдено: {completedHalls.length} из {totalHalls}
          </Text>
          <TouchableOpacity
            style={styles.backButton}
            onPress={() => router.push('/')}
          >
            <Text style={styles.backButtonText}>Вернуться к квесту</Text>
          </TouchableOpacity>
        </View>
      </View>
    );
  }
  
  return (
    <ScrollView style={styles.container}>
      <View style={styles.certificate}>
        <View style={styles.certificateHeader}>
          <Text style={styles.certificateTitle}>МУЗЕЙНЫЙ КВЕСТ</Text>
          <Text style={styles.certificateSubtitle}>Сертификат об окончании</Text>
        </View>
        
        <View style={styles.certificateBody}>
          <Text style={styles.awardText}>Награждается</Text>
          <Text style={styles.nameText}>ИССЛЕДОВАТЕЛЬ МУЗЕЯ</Text>
          
          <View style={styles.divider} />
          
          <Text style={styles.descriptionText}>
            За успешное прохождение всех залов музея и выполнение квестовых заданий
          </Text>
          
          <View style={styles.hallsList}>
            <Text style={styles.hallsTitle}>Пройденные залы:</Text>
            {completedHalls.map((hallId, index) => {
              const hall = halls.find(h => h.id === hallId);
              return (
                <View key={hallId} style={styles.hallItem}>
                  <Text style={styles.checkmark}>✓</Text>
                  <Text style={styles.hallName}>{hall?.title}</Text>
                </View>
              );
            })}
          </View>
          
          <View style={styles.signatureContainer}>
            <View style={styles.signatureLine}>
              <Text style={styles.signatureText}>Директор музея</Text>
              <Text style={styles.signatureName}>_________________</Text>
            </View>
            <View style={styles.signatureLine}>
              <Text style={styles.signatureText}>Дата</Text>
              <Text style={styles.dateText}>{new Date().toLocaleDateString('ru-RU')}</Text>
            </View>
          </View>
        </View>
        
        <View style={styles.stampContainer}>
          <Text style={styles.stamp}>🏛️</Text>
          <Text style={styles.stampText}>МУЗЕЙ</Text>
        </View>
      </View>
      
      <View style={styles.buttonContainer}>
        <TouchableOpacity style={styles.shareButton} onPress={shareCertificate}>
          <Text style={styles.shareButtonText}>📤 Поделиться сертификатом</Text>
        </TouchableOpacity>
        
        <TouchableOpacity
          style={styles.homeButton}
          onPress={() => router.push('/')}
        >
          <Text style={styles.homeButtonText}>🏠 На главную</Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f0e6d3',
  },
  certificate: {
    backgroundColor: '#fff',
    margin: 20,
    marginTop: 40,
    borderRadius: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 8,
    elevation: 6,
    overflow: 'hidden',
  },
  certificateHeader: {
    backgroundColor: '#2c3e50',
    padding: 24,
    alignItems: 'center',
  },
  certificateTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#f1c40f',
    letterSpacing: 2,
  },
  certificateSubtitle: {
    fontSize: 14,
    color: '#ecf0f1',
    marginTop: 4,
  },
  certificateBody: {
    padding: 24,
  },
  awardText: {
    textAlign: 'center',
    fontSize: 16,
    color: '#7f8c8d',
    marginBottom: 8,
  },
  nameText: {
    textAlign: 'center',
    fontSize: 28,
    fontWeight: 'bold',
    color: '#2c3e50',
    marginBottom: 16,
  },
  divider: {
    height: 2,
    backgroundColor: '#bdc3c7',
    marginVertical: 20,
  },
  descriptionText: {
    textAlign: 'center',
    fontSize: 14,
    color: '#34495e',
    lineHeight: 20,
    marginBottom: 24,
  },
  hallsList: {
    marginBottom: 24,
  },
  hallsTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#2c3e50',
    marginBottom: 12,
  },
  hallItem: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
  },
  checkmark: {
    fontSize: 16,
    color: '#27ae60',
    marginRight: 8,
    fontWeight: 'bold',
  },
  hallName: {
    fontSize: 14,
    color: '#34495e',
  },
  signatureContainer: {
    marginTop: 16,
    borderTopWidth: 1,
    borderTopColor: '#ecf0f1',
    paddingTop: 20,
  },
  signatureLine: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 12,
  },
  signatureText: {
    fontSize: 12,
    color: '#7f8c8d',
  },
  signatureName: {
    fontSize: 12,
    color: '#2c3e50',
  },
  dateText: {
    fontSize: 12,
    color: '#2c3e50',
  },
  stampContainer: {
    position: 'absolute',
    bottom: 80,
    right: 30,
    opacity: 0.3,
    alignItems: 'center',
  },
  stamp: {
    fontSize: 50,
  },
  stampText: {
    fontSize: 12,
    fontWeight: 'bold',
    color: '#c0392b',
  },
  buttonContainer: {
    padding: 20,
    paddingBottom: 40,
  },
  shareButton: {
    backgroundColor: '#3498db',
    padding: 16,
    borderRadius: 12,
    alignItems: 'center',
    marginBottom: 12,
  },
  shareButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
  },
  homeButton: {
    backgroundColor: '#2c3e50',
    padding: 16,
    borderRadius: 12,
    alignItems: 'center',
  },
  homeButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
  },
  errorContainer: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 40,
  },
  errorIcon: {
    fontSize: 64,
    marginBottom: 20,
  },
  errorTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#2c3e50',
    marginBottom: 12,
  },
  errorText: {
    fontSize: 16,
    color: '#7f8c8d',
    textAlign: 'center',
    marginBottom: 16,
  },
  progressText: {
    fontSize: 14,
    color: '#3498db',
    fontWeight: '500',
    marginBottom: 24,
  },
  backButton: {
    backgroundColor: '#2c3e50',
    paddingHorizontal: 24,
    paddingVertical: 12,
    borderRadius: 8,
  },
  backButtonText: {
    color: '#fff',
    fontSize: 16,
  },
});
