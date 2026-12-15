from datetime import datetime, timezone
from unittest.mock import patch

from django.contrib import messages
from django.contrib.auth import get_user_model
from django.contrib.messages.storage.base import Message
from django.template.loader import render_to_string
from django.test import TestCase
from django.urls import reverse
from django.utils.timezone import override


class DashboardTests(TestCase):
    def test_homepage_leaves_theme_artwork_to_css(self):
        response = self.client.get(reverse('homepage'))
        self.assertContains(response, 'class="scene"', count=1)
        self.assertNotContains(response, '<svg class="scene')

    def test_profile_displays_each_message_once_with_its_level(self):
        html = render_to_string('users/profile.html', {
            'messages': [
                Message(messages.ERROR, 'Update failed'),
                Message(messages.SUCCESS, 'Profile saved'),
            ],
            'DEFAULT_MESSAGE_LEVELS': messages.DEFAULT_LEVELS,
        })
        self.assertEqual(html.count('Update failed'), 1)
        self.assertEqual(html.count('Profile saved'), 1)
        self.assertIn('class="alert alert-error" role="alert"', html)
        self.assertIn('class="alert alert-success" role="status"', html)

    @override('Europe/Vilnius')
    def test_calendar_and_heading_share_the_local_date(self):
        self.client.force_login(get_user_model().objects.create_user(username='lifter'))
        late_utc = datetime(2026, 1, 1, 23, tzinfo=timezone.utc)
        with patch('django.utils.timezone.now', return_value=late_utc):
            homepage = self.client.get(reverse('homepage'))
            days = self.client.get(reverse('calendar-data')).json()
        self.assertContains(homepage, 'datetime="2026-01-02"')
        self.assertEqual([day['date'] for day in days if day['is_today']], ['2026-01-02'])
