package com.retailapp.notification;

import java.time.Instant;
import java.util.ArrayList;
import java.util.Comparator;
import java.util.List;
import java.util.Map;
import java.util.concurrent.ConcurrentHashMap;
import java.util.concurrent.atomic.AtomicLong;

import org.springframework.stereotype.Service;

@Service
public class NotificationService {

    private final Map<Long, NotificationMessage> notifications = new ConcurrentHashMap<>();
    private final AtomicLong idSequence = new AtomicLong(1);

    public NotificationMessage sendNotification(NotificationRequest request) {
        long id = idSequence.getAndIncrement();
        NotificationMessage notification = new NotificationMessage(id, request.userId(), request.message(), NotificationStatus.SENT, Instant.now());
        notifications.put(id, notification);
        return notification;
    }

    public List<NotificationMessage> getAllNotifications() {
        List<NotificationMessage> result = new ArrayList<>(notifications.values());
        result.sort(Comparator.comparing(NotificationMessage::id));
        return result;
    }
}
