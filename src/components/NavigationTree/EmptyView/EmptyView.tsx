import {block} from '../../../utils/cn';
import {TreeView} from '../../TreeView/TreeView';
import i18n from '../i18n';

import './EmptyView.scss';

interface EmptyViewProps {
    level?: number;
}

const b = block('ydb-navigation-tree-view-empty');

export function EmptyView({level}: EmptyViewProps) {
    const {t} = i18n.useTranslation();

    return <TreeView name={<span className={b()}>{t('label_empty')}</span>} level={level} />;
}
