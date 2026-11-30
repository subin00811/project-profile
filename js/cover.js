$(document).ready(function(){

	var p = 0;          // 지퍼가 열린 정도 (0 = 닫힘, 1 = 다 열림)
	var done = false;   // 다 열렸는지 여부

	// 지퍼가 벌어진 곡선 모양 만들기
	function edge(x, cy, open, dir){
		var d = 'M' + x + ' ' + cy;
		var i;
		for(i = 1; i <= 40; i++){
			var px = x - x * i / 40;
			var off = open * Math.pow(i / 40, 1.8);
			d = d + ' L' + px + ' ' + (cy + off * dir);
		}
		return d;
	}

	// 지퍼 그리기
	function draw(){
		var W = $('.sec1').width();
		var H = $('.sec1').height();
		var cy = Math.round(H * 0.6);   // 지퍼 높이 위치
		var x = 60 + p * (W - 60);       // 손잡이 위치
		var open = p * H * 0.62;         // 벌어지는 크기

		var top = '0 0,' + W + 'px 0,' + W + 'px ' + cy + 'px,' + x + 'px ' + cy + 'px';
		var bot = '0 ' + H + 'px,' + W + 'px ' + H + 'px,' + W + 'px ' + cy + 'px,' + x + 'px ' + cy + 'px';
		var i;
		for(i = 1; i <= 40; i++){
			var px = x - x * i / 40;
			var off = open * Math.pow(i / 40, 1.8);
			top = top + ',' + px + 'px ' + (cy - off) + 'px';
			bot = bot + ',' + px + 'px ' + (cy + off) + 'px';
		}

		$('.sec1 .half.top').css('clip-path', 'polygon(' + top + ')');
		$('.sec1 .half.bottom').css('clip-path', 'polygon(' + bot + ')');
		$('.sec1 .zipper .e1').attr('d', edge(x, cy - 6, open, -1));
		$('.sec1 .zipper .e2').attr('d', edge(x, cy + 6, open, 1));
		$('.sec1 .zipper .cl').attr('d', 'M' + x + ' ' + cy + ' L' + W + ' ' + cy);
		$('.sec1 .pull').css({left: x, top: cy});

		// 다 열리면 표지를 위아래로 빼고 폴더를 올림
		if(p >= 1 && !done){
			done = true;
			var move = 'transform 1s cubic-bezier(.7,0,.3,1)';   // 표지 반쪽과 같은 속도
			$('.sec1 .pull, .sec1 .zipper .cl').fadeOut(200);    // 손잡이와 가운데 선만 먼저 사라짐
			$('.sec1 .zipper .e1').css({transition: move, transform: 'translateY(-' + H + 'px)'});
			$('.sec1 .zipper .e2').css({transition: move, transform: 'translateY(' + H + 'px)'});
			$('.sec1 .half').addClass('gone');
			$('.sec1 .inside').addClass('show');
		}
	}

	draw();

	// 0.5초 뒤에 1.8초 동안 지퍼가 저절로 열림
	setTimeout(function(){
		$({v: 0}).animate({v: 1}, {
			duration: 1500,
			easing: 'swing',
			step: function(now){
				p = now;
				draw();
			},
			complete: function(){
				p = 1;
				draw();
			}
		});
	}, 500);

	// 창 크기가 바뀌면 다시 그리기
	$(window).on('resize', draw);

    // 두 번째 섹션부터 메뉴 보이기
	function menuCheck(){
		var sec2 = $('#wrap section').eq(1).offset().top;   // 두 번째 섹션 위치
		var half = $(window).height() / 2;
		if($(window).scrollTop() >= sec2 - half){
			$('#menu').addClass('show');
		}else{
			$('#menu').removeClass('show');
		}
	}
	menuCheck();
	$(window).on('scroll', menuCheck);
});