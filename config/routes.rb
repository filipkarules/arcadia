Rails.application.routes.draw do
  devise_for :users
root 'posts#index'

get 'reg' => 'pages#reg'
get 'login' => 'pages#login'
end
