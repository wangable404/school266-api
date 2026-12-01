const sequelize = require('../db');
const { DataTypes } = require('sequelize');

const DashboardStat = sequelize.define('dashboard_stat', {
    id: {
        type: DataTypes.STRING,
        primaryKey: true,
        allowNull: false
    },
    type: {
        type: DataTypes.ENUM('students', 'teachers', 'events', 'wins'),
        allowNull: false
    },
    count: {
        type: DataTypes.STRING,
        allowNull: false,
        defaultValue: 0
    },
    percentage_change: {
        type: DataTypes.FLOAT,
        allowNull: false,
        defaultValue: 0
    },
    updated_at: {
        type: DataTypes.DATE,
        allowNull: false,
        defaultValue: DataTypes.NOW
    }
}, {
    timestamps: false
});

const DashboardHistory = sequelize.define('dashboard_history', {
    id: {
        type: DataTypes.STRING,
        primaryKey: true,
        allowNull: false
    },
    type: {
        type: DataTypes.ENUM('students', 'teachers', 'events', 'wins'),
        allowNull: false
    },
    count: {
        type: DataTypes.INTEGER,
        allowNull: false
    },
    year: {
        type: DataTypes.INTEGER,
        allowNull: false
    },
    month: {
        type: DataTypes.INTEGER,
        allowNull: false
    }
}, {
    timestamps: false
});

const Parental = sequelize.define('parental', {
    id: {
        type: DataTypes.STRING,
        primaryKey: true,
        allowNull: false
    },
    icon: {
        type: DataTypes.STRING,
        allowNull: false
    },
    name: {
        type: DataTypes.STRING,
        allowNull: false
    },
    phone: {
        type: DataTypes.STRING,
        allowNull: false
    },
    childClass: {
        type: DataTypes.STRING,
        allowNull: false
    },
    childName: {
        type: DataTypes.STRING,
        allowNull: false
    }
})

const Gallery = sequelize.define('gallery', {
    id: {
        type: DataTypes.STRING,
        primaryKey: true,
        allowNull: false
    },
    img: {
        type: DataTypes.STRING,
        allowNull: false
    },
    title: {
        type: DataTypes.STRING,
        allowNull: false
    },
    desc: {
        type: DataTypes.STRING,
        allowNull: false
    }
})

const Events = sequelize.define('events', {
    id: {
        type: DataTypes.STRING,
        primaryKey: true,
        allowNull: false
    },
    title: {
        type: DataTypes.STRING,
        allowNull: false
    },
    desc: {
        type: DataTypes.STRING,
        allowNull: false
    },
    day: {
        type: DataTypes.STRING,
        allowNull: false
    },
    month: {
        type: DataTypes.STRING,
        allowNull: false
    },
    startTime: {
        type: DataTypes.STRING,
        allowNull: false
    },
    endTime: {
        type: DataTypes.STRING,
        allowNull: false
    }
})

const Clubs = sequelize.define('clubs', {
    id: {
        type: DataTypes.STRING,
        primaryKey: true,
        allowNull: false
    },
    icon: {
        type: DataTypes.STRING,
        allowNull: false
    },
    title: {
        type: DataTypes.STRING,
        allowNull: false
    },
    week: {
        type: DataTypes.STRING,
        allowNull: false
    },
    time: {
        type: DataTypes.STRING,
        allowNull: false
    }
})
const Achivments = sequelize.define('achivments', {
    id: {
        type: DataTypes.STRING,
        primaryKey: true,
        allowNull: false
    },
    img: {
        type: DataTypes.STRING,
        allowNull: false
    },
    date: {
        type: DataTypes.STRING,
        allowNull: false
    },
    title: {
        type: DataTypes.STRING,
        allowNull: false
    },
    desc: {
        type: DataTypes.STRING,
        allowNull: false
    }
})

module.exports = {
    DashboardStat,
    DashboardHistory,
    Achivments,
    Parental,
    Gallery,
    Events,
    Clubs
};
