// Landing page buttons functionality
document.addEventListener('DOMContentLoaded', function() {
    document.querySelectorAll('button').forEach(button => {
        button.addEventListener('click', function() {
            if (this.id === 'navbar-btn' || this.id === 'content-btn') {
                const originalHTML = this.innerHTML;
                this.innerHTML = 'Loading...';
                this.disabled = true;
                this.style.opacity = '0.8';
                this.style.transform = 'translateY(0)';
                
                setTimeout(() => {
                    this.innerHTML = originalHTML;
                    this.disabled = false;
                    this.style.opacity = '1';
                }, 1000);
            } else if (this.classList.contains('library-button')) {
                document.querySelectorAll('.library-button').forEach(btn => {
                    btn.classList.remove('active');
                    btn.style.background = '#ffedd5';
                    btn.style.borderColor = '#fdba74';
                    btn.style.boxShadow = 'none';
                    btn.style.transform = 'translateY(0)';
                });
                
                this.classList.add('active');
                this.style.background = '#fed7aa';
                this.style.borderColor = '#f97316';
                this.style.boxShadow = '0 4px 12px rgba(251, 146, 60, 0.4)';
                this.style.transform = 'translateY(-1px)';
                
                const buttonName = this.querySelector('span').textContent;
                alert(`Selected: ${buttonName} design library`);
            }
        });
    });

    // Signup form functionality
    document.querySelectorAll('.option').forEach(option => {
        option.addEventListener('click', function() {
            const parent = this.parentElement;
            parent.querySelectorAll('.option').forEach(opt => {
                opt.classList.remove('selected');
            });
            this.classList.add('selected');
        });
    });

    document.querySelector('.submit-btn').addEventListener('click', function() {
        const email = document.getElementById('email').value;
        const username = document.getElementById('username').value;
        
        if (!email || !username) {
            alert('Please fill in the required fields: Email and Username');
            return;
        }
        
        const btn = this;
        const originalText = btn.innerHTML;
        btn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Creating Account...';
        btn.disabled = true;
        
        setTimeout(() => {
            btn.innerHTML = '<i class="fas fa-check"></i> Account Created!';
            btn.style.background = 'linear-gradient(to right, #2ecc71, #27ae60)';
            
            setTimeout(() => {
                alert('Account created successfully!');
                btn.innerHTML = originalText;
                btn.disabled = false;
                btn.style.background = 'linear-gradient(to right, #FF6B35, #E55A2B)';
            }, 1500);
        }, 1500);
    });
    
    // Update copyright year automatically
    document.querySelector('.footer-copyright').innerHTML = `Pockit.Ai © ${new Date().getFullYear()}`;
});