import {
  AngularIcon,
  C,
  CPlusplus,
  Css3,
  Dart,
  DjangoIcon,
  FirebaseIcon,
  Flutter,
  Html5,
  Java,
  Javascript,
  MongodbIcon,
  Mysql,
  NodejsIcon,
  Python,
  SqliteIcon,
  _React,
} from '@dev.icons/react';
import { Express, Flask } from '@dev.icons/react/mono';

const ICON_MAP = {
  C: C,
  'C++': CPlusplus,
  Python: Python,
  Java: Java,
  JavaScript: Javascript,
  HTML5: Html5,
  CSS3: Css3,
  Dart: Dart,
  React: _React,
  Angular: AngularIcon,
  Flask: Flask,
  Django: DjangoIcon,
  'Node.js': NodejsIcon,
  Express: Express,
  Flutter: Flutter,
  MySQL: Mysql,
  MongoDB: MongodbIcon,
  Firebase: FirebaseIcon,
  SQLite: SqliteIcon,
};

export default function SkillIcon({ name }) {
  const IconComponent = ICON_MAP[name];

  if (!IconComponent) {
    return (
      <span className="material-symbols-outlined text-base text-neon-cyan shrink-0" aria-hidden="true">
        terminal
      </span>
    );
  }

  return (
    <IconComponent
      size={16}
      aria-hidden="true"
      className="w-4 h-4 shrink-0 text-on-surface"
    />
  );
}
