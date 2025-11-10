export default function MissionCard({ icon: Icon, title, description }) {
    return (
      <div className="bg-white rounded-xl p-6 card-shadow hover:card-shadow-hover transition-shadow">
        <div 
          className="w-12 h-12 rounded-lg flex items-center justify-center mb-4"
          style={{ backgroundColor: 'var(--color-bg-light)' }}
        >
          <Icon className="w-6 h-6" style={{ color: 'var(--color-primary)' }} />
        </div>
        <h3 className="mb-2">{title}</h3>
        <p className="text-sm" style={{ color: 'var(--color-text-secondary)' }}>
          {description}
        </p>
      </div>
    );
  }