const passport = require('passport');
const GoogleStrategy = require('passport-google-oauth20').Strategy;
const User = require('../models/user');
require('dotenv').config();

passport.use(
    new GoogleStrategy(
        {
            clientID: process.env.GOOGLE_CLIENT_ID,
            clientSecret: process.env.GOOGLE_CLIENT_SECRET,
            callbackURL: process.env.GOOGLE_CALLBACK_URL || 'http://localhost:5000/api/v1/auth/google/callback',
        },
        async (accessToken, refreshToken, profile, done) => {
            try {
                // Check if user already exists
                let user = await User.findOne({ email: profile.emails[0].value });

                if (user) {
                    // User exists, return user
                    return done(null, user);
                } else {
                    // Create new user
                    const Profile = require('../models/profile');
                    
                    // Create profile details
                    const profileDetails = await Profile.create({
                        gender: null,
                        dateOfBirth: null,
                        about: null,
                        contactNumber: null
                    });

                    // Create user
                    user = await User.create({
                        firstName: profile.name.givenName,
                        lastName: profile.name.familyName,
                        email: profile.emails[0].value,
                        password: null, // No password for Google auth users
                        accountType: 'Student',
                        additionalDetails: profileDetails._id,
                        approved: true,
                        image: profile.photos[0]?.value || `https://api.dicebear.com/5.x/initials/svg?seed=${profile.name.givenName} ${profile.name.familyName}`,
                        isGoogleAuth: true
                    });

                    return done(null, user);
                }
            } catch (error) {
                return done(error, null);
            }
        }
    )
);

passport.serializeUser((user, done) => {
    done(null, user.id);
});

passport.deserializeUser(async (id, done) => {
    try {
        const user = await User.findById(id);
        done(null, user);
    } catch (error) {
        done(error, null);
    }
});

module.exports = passport;
