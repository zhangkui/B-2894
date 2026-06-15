from django.shortcuts import render, redirect
from django.contrib.auth import authenticate, login as auth_login, logout as auth_logout
from django.http import JsonResponse
from django.contrib.auth.decorators import login_required
from django.views.decorators.csrf import ensure_csrf_cookie
from .utils import generate_captcha, get_rsa_keys, decrypt_password
import json

def get_captcha(request):
    img_str, answer = generate_captcha()
    request.session['captcha_answer'] = answer
    return JsonResponse({'img': img_str})

def get_public_key(request):
    _, pub_key = get_rsa_keys()
    return JsonResponse({'pub_key': pub_key})

@ensure_csrf_cookie
def user_login(request):
    if request.method == 'POST':
        try:
            data = json.loads(request.body)
            username = data.get('username', '').strip()
            password = data.get('password', '')
            captcha = data.get('captcha', '').strip()
            
            if not username or not password or not captcha:
                return JsonResponse({'success': False, 'message': '请填写完整登录信息'}, status=400)
            
            session_captcha = request.session.get('captcha_answer')
            if not session_captcha or captcha != session_captcha:
                return JsonResponse({'success': False, 'message': '验证码错误'}, status=400)
            
            # Decrypt password
            decrypted_password = decrypt_password(password)
            if not decrypted_password:
                return JsonResponse({'success': False, 'message': '安全传输校验失败'}, status=400)
            
            user = authenticate(request, username=username, password=decrypted_password)
            if user is not None:
                auth_login(request, user)
                return JsonResponse({'success': True, 'message': '登录成功'})
            else:
                return JsonResponse({'success': False, 'message': '用户名或密码错误'}, status=400)
        except Exception as e:
            return JsonResponse({'success': False, 'message': str(e)}, status=400)
            
    return render(request, 'login.html')

@login_required
def logout_view(request):
    auth_logout(request)
    return redirect('login')

@login_required
def menu_page(request, page_name):
    titles = {
        'dashboard': '仪表盘',
        'goods-storage': '货物入库',
        'category-management': '类型管理',
        'unit-management': '单位管理',
        'category': '品类管理',
        'variety': '品种管理',
        'query-export': '查询导出',
        'daily-report': '每日报表',
        'warning': '库存预警',
        'approval-area': '审批区域',
        'personnel-management': '人员管理',
        'attendance-management': '考勤人员管理',
        'outbound-staff': '出库人员管理',
    }
    title = titles.get(page_name, '页面')
    return render(request, f'pages/{page_name}.html', {'title': title, 'page_name': page_name})

@login_required
def dashboard(request):
    return render(request, 'pages/dashboard.html', {'title': '仪表盘', 'page_name': 'dashboard'})
