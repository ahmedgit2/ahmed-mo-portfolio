import { useTranslation } from 'react-i18next';
import DemoPanel from '../sharedComponents/DemoPanel';
import BridgeLog from '../sharedComponents/BridgeLog';
import CodeTabs from '../sharedComponents/CodeTabs';
import { useStagedLog, type LogLine } from '../sharedComponents/useStagedLog';

export default function RailsDemo() {
  const { t } = useTranslation();
  const { lines, run } = useStagedLog(450);

  const STEPS: LogLine[] = [
    { text: t('demoUI.rails.step1'), kind: 'cur' },
    { text: t('demoUI.rails.step2'), kind: 'cur' },
    { text: t('demoUI.rails.step3'), kind: 'cur' },
    { text: t('demoUI.rails.step4'), kind: 'cur' },
    { text: t('demoUI.rails.step5'), kind: 'ok' },
  ];

  return (
    <DemoPanel desc={t('demoText.rails.desc')} note={t('demoText.rails.note')}>
      <div className="demo-box">
        <button className="btn btn-primary" style={{ padding: '9px 16px', marginBottom: 14 }} onClick={() => run(STEPS)}>{t('demoUI.rails.runButton')}</button>
        <BridgeLog lines={lines} placeholder={t('demoUI.rails.placeholder')} minHeight={STEPS.length * 23} />
      </div>
      <CodeTabs
        files={[
          {
            name: 'config/routes.rb',
            code: `Rails.application.routes.draw do
  namespace :api do
    namespace :v1 do          # versioned from day one — old app builds keep working
      resources :tickets, only: %i[index show create update]
    end
  end
end`,
          },
          {
            name: 'app/controllers/api/v1/tickets_controller.rb',
            code: `class Api::V1::TicketsController < Api::BaseController
  before_action :authenticate!   # verifies the bearer token, sets current_user

  def index
    tickets = policy_scope(Ticket)
      .where(status: params[:status])         # filtered server-side
      .includes(:assignee)                    # one extra query, not one per row
      .page(params[:page]).per(params[:per_page] || 20)

    render json: tickets, each_serializer: TicketSerializer, meta: pagination(tickets)
  end

  private

  def ticket_params
    params.require(:ticket).permit(:title, :status, :assignee_id)  # strong params
  end
end`,
          },
          {
            name: 'app/serializers/ticket_serializer.rb',
            code: `# The mobile screen renders id, title, status, assignee name — so that is all
# the response carries. Same idea as a BFF: shape the payload for the client.
class TicketSerializer < ActiveModel::Serializer
  attributes :id, :title, :status
  attribute(:assignee_name) { object.assignee&.name }
end`,
          },
        ]}
      />
    </DemoPanel>
  );
}
