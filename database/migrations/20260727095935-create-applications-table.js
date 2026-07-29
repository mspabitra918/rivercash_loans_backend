'use strict';

const TABLE = 'applications';

module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.sequelize.query(
      'CREATE EXTENSION IF NOT EXISTS "pgcrypto";',
    );

    await queryInterface.createTable(TABLE, {
      id: {
        type: Sequelize.UUID,
        primaryKey: true,
        allowNull: false,
        defaultValue: Sequelize.literal('gen_random_uuid()'),
      },

      // Loan
      desired_loan_amount: {
        type: Sequelize.INTEGER,
        allowNull: false,
      },
      zip_zode: {
        type: Sequelize.STRING(10),
        allowNull: false,
      },
      state: {
        type: Sequelize.STRING(100),
        allowNull: false,
      },

      // Employment
      employment_status: {
        type: Sequelize.ENUM('Employed', 'Self-Employed', 'Benefits', 'Other'),
        allowNull: false,
      },
      monthly_income: {
        type: Sequelize.STRING(255),
        allowNull: false,
      },
      credit_score: {
        type: Sequelize.ENUM('Excellent', 'Good', 'Fair', 'Poor'),
        allowNull: false,
      },

      // Banking
      account_type: {
        type: Sequelize.ENUM('Checking', 'Savings'),
        allowNull: false,
      },
      bank_name: {
        type: Sequelize.STRING(255),
        allowNull: false,
      },
      time_at_bank: {
        type: Sequelize.ENUM(
          'Less than 1 month',
          '1 - 3 months',
          '3 - 6 months',
          '6 - 12 months',
          '1+ years',
          '3+ years',
        ),
        allowNull: false,
      },

      // Personal
      first_name: {
        type: Sequelize.STRING(255),
        allowNull: false,
      },
      last_name: {
        type: Sequelize.STRING(255),
        allowNull: false,
      },
      email: {
        type: Sequelize.STRING(255),
        allowNull: false,
      },
      phone: {
        type: Sequelize.STRING(255),
        allowNull: false,
      },

      // Consent
      consent: {
        type: Sequelize.STRING(255),
        allowNull: false,
      },
      consent_text: {
        type: Sequelize.TEXT, // Changed to TEXT to prevent length errors
        allowNull: false,
      },
      consent_timestamp: {
        type: Sequelize.STRING(255),
        allowNull: false,
      },

      // TrustedForm / Jornaya
      trusted_form_cert_url: {
        type: Sequelize.TEXT,
        allowNull: false,
      },
      jornaya_lead_id: {
        type: Sequelize.STRING(255),
        allowNull: true,
      },

      // Security
      recaptcha_token: {
        type: Sequelize.TEXT,
        allowNull: true,
      },
      website: {
        type: Sequelize.STRING(255),
        allowNull: false,
      },

      // Tracking
      page_url: {
        type: Sequelize.TEXT, // Changed to TEXT for long URLs
        allowNull: false,
      },
      utm: {
        type: Sequelize.TEXT, // Changed to TEXT for JSON strings
        allowNull: false,
      },
      referrer: {
        type: Sequelize.TEXT, // Changed to TEXT
        allowNull: false,
      },
      timezone: {
        type: Sequelize.STRING(255),
        allowNull: false,
      },
      language: {
        type: Sequelize.STRING(255),
        allowNull: false,
      },

      // Underwriting state
      status: {
        type: Sequelize.ENUM('in_review', 'approved', 'declined', 'withdrawn'),
        allowNull: false,
        defaultValue: 'in_review',
      },
      consent_ip: {
        type: Sequelize.INET,
        allowNull: true,
      },
      consent_user_agent: {
        type: Sequelize.TEXT,
        allowNull: true,
      },

      created_at: {
        type: Sequelize.DATE,
        allowNull: false,
        defaultValue: Sequelize.fn('NOW'),
      },
      updated_at: {
        type: Sequelize.DATE,
        allowNull: false,
        defaultValue: Sequelize.fn('NOW'),
      },
    });

    await queryInterface.addIndex(TABLE, ['email']);
    await queryInterface.addIndex(TABLE, ['phone']);
    await queryInterface.addIndex(TABLE, ['first_name']);
    await queryInterface.addIndex(TABLE, ['last_name']);
    await queryInterface.addIndex(TABLE, ['status', 'created_at']);
    await queryInterface.addIndex(TABLE, ['created_at']);
  },

  async down(queryInterface) {
    await queryInterface.dropTable(TABLE);
    await queryInterface.sequelize.query(
      'DROP TYPE IF EXISTS "enum_applications_employment_status";',
    );
    await queryInterface.sequelize.query(
      'DROP TYPE IF EXISTS "enum_applications_credit_score";',
    );
    await queryInterface.sequelize.query(
      'DROP TYPE IF EXISTS "enum_applications_account_type";',
    );
    await queryInterface.sequelize.query(
      'DROP TYPE IF EXISTS "enum_applications_time_at_bank";',
    );
    await queryInterface.sequelize.query(
      'DROP TYPE IF EXISTS "enum_applications_status";',
    );
  },
};
